import User from "../models/user.model.js";
import FriendRequest from "../models/FriendRequest.js";

export async function getRecommendedUsers(req, res) {
    try {
        const currentUserId = req.user.id;
        const currUser = req.user;

        // Get all onboarded users who aren't friends or the current user
        const allUsers = await User.find({
            $and: [
                { _id: { $ne: currentUserId } },
                { _id: { $nin: currUser.friends } },
                { isOnboarded: true }
            ]
        }).select("fullName profilePic bio nativeLanguage learningLanguage location");

        // Calculate match scores for each user
        const usersWithScores = allUsers.map(user => {
            let score = 0;
            let matchReasons = [];

            // Language matching (most important)
            // User's learning language matches other's native language
            if (currUser.learningLanguage && user.nativeLanguage && 
                currUser.learningLanguage.toLowerCase() === user.nativeLanguage.toLowerCase()) {
                score += 50;
                matchReasons.push("Language partner");
            }
            // User's native language matches other's learning language
            if (currUser.nativeLanguage && user.learningLanguage && 
                currUser.nativeLanguage.toLowerCase() === user.learningLanguage.toLowerCase()) {
                score += 50;
                matchReasons.push("Can help you learn");
            }
            // Same learning language
            if (currUser.learningLanguage && user.learningLanguage && 
                currUser.learningLanguage.toLowerCase() === user.learningLanguage.toLowerCase()) {
                score += 20;
                matchReasons.push("Same learning goal");
            }
            // Same native language
            if (currUser.nativeLanguage && user.nativeLanguage && 
                currUser.nativeLanguage.toLowerCase() === user.nativeLanguage.toLowerCase()) {
                score += 10;
                matchReasons.push("Same native language");
            }

            // Location matching (if available)
            if (currUser.location && user.location) {
                const currLocation = currUser.location.toLowerCase();
                const userLocation = user.location.toLowerCase();
                
                // Exact match
                if (currLocation === userLocation) {
                    score += 15;
                    matchReasons.push("Same location");
                }
                // Partial match (city or country)
                else if (currLocation.includes(userLocation) || userLocation.includes(currLocation)) {
                    score += 8;
                    matchReasons.push("Nearby");
                }
            }

            // Bio similarity (basic keyword matching)
            if (currUser.bio && user.bio) {
                const currBioWords = currUser.bio.toLowerCase().split(/\s+/);
                const userBioWords = user.bio.toLowerCase().split(/\s+/);
                const commonWords = currBioWords.filter(word => 
                    word.length > 3 && userBioWords.includes(word)
                );
                if (commonWords.length > 0) {
                    score += Math.min(commonWords.length * 2, 10);
                    matchReasons.push("Similar interests");
                }
            }

            return {
                ...user.toObject(),
                matchScore: score,
                matchReasons: matchReasons
            };
        });

        // Sort by match score (highest first) and limit to top 20
        const sortedUsers = usersWithScores
            .sort((a, b) => b.matchScore - a.matchScore)
            .slice(0, 20);

        res.status(200).json(sortedUsers);
    } catch (error) {
        console.error("Error fetching recommended users:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}


export async function getMyFriends(req, res) {
    try {
        const user = await User.findById(req.user.id).select("friends")
        .populate("friends", "fullName profilePic nativeLanguage learningLanguage ");//populate used to grab user dewtails from friends array

        res.status(200).json(user.friends);


    } catch (error) {
        console.error("Error fetching friends:", error);
        res.status(500).json({ message: "Internal server error" });
        
    }
}

export async function sendFriendRequest(req, res) {
    try {
        const myId = req.user.id;
        const {id:recipientId} = req.params; 

        //prevent sending request to oneself
        if(myId === recipientId){
            return res.status(400).json({message:"Cannot send friend request to yourself"});
        }

        const recipient = await User.findById(recipientId);
        if(!recipient){
            return res.status(404).json({message:"Recipient user not found"});
        }

        //check if already friends

        if(recipient.friends.includes(myId)){
            return res.status(400).json({message:"User is already your friend"});
        }
        const existingRequest = await FriendRequest.findOne({
            $or:[
                {sender:myId, recipient:recipientId},
                {sender:recipientId, recipient:myId},
            ],
        });

        //check if friend request already exists
        if(existingRequest){
            return res.status(400).json({message:"Friend request already exists"});
        }

        const friendRequest = new FriendRequest({
            sender:myId,
            recipient:recipientId,
        });
        
        await friendRequest.save();
        res.status(201).json( friendRequest);
    } catch (error) {
        console.error("Error sending friend request:", error);
        res.status(500).json({ message: "Internal server error" });
        
    }
}

export async function acceptFriendRequest(req, res) {
    try {
        const {id:requestId} = req.params;
        const friendRequest = await FriendRequest.findById(requestId);
        
        if(!friendRequest){
            return res.status(404).json({message:"Friend request not found"});
        }
        // verify that the logged-in user is the recipient of the friend request
        if(friendRequest.recipient.toString() !== req.user.id){
            return res.status(403).json({message:"Not authorized to accept this friend request"});
        }
        friendRequest.status="accepted";
        await friendRequest.save();

        //update both users' friends lists
        //$addToSet add element to array only if it doesn't already exist
        await User.findByIdAndUpdate(friendRequest.sender, {
            $addToSet:{friends:friendRequest.recipient},
        });
        await User.findByIdAndUpdate(friendRequest.recipient, {
            $addToSet:{friends:friendRequest.sender},
        });
        res.status(200).json({message:"Friend request accepted"});
    } catch (error) {
        console.error("Error accepting friend request:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export async function getFriendRequests(req, res) {
    try {
        const incomingReqs= await FriendRequest.find({
            recipient:req.user.id,
            status:"pending",
        }).populate("sender", "fullName profilePic nativeLanguage learningLanguage ");

        const acceptedReqs= await FriendRequest.find({
            sender:req.user.id,
            status:"accepted",
        }).populate("recipient", "fullName profilePic ");

        res.status(200).json({incomingReqs, acceptedReqs});


    } catch (error) {
        console.error("Error fetching friend requests:", error);
        res.status(500).json({ message: "Internal server error" });
        
    }
}

export async function getOutgoingFriendRequests(req, res) {
    try {
        const outgoingReqs= await FriendRequest.find({
            sender:req.user.id,
            status:"pending",
        }).populate("recipient", "fullName profilePic nativeLanguage learningLanguage ");

        res.status(200).json(outgoingReqs);
    } catch (error) {
        console.error("Error fetching outgoing friend requests:", error);
        res.status(500).json({ message: "Internal server error" });
        
    }
}
