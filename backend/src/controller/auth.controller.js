
import { upsertStreamUser } from "../lib/stream.js";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken"; 
import crypto from "crypto";

export async function signup(req, res) {
    const { email, password, fullName } = req.body;


    try{
        if (!email || !password || !fullName) {
            return res.status(400).json({ message: "All fields are required." });
        };

        if (password.length < 8) {
            return res.status(400).json({ message: "Password must be at least 8 characters long." });
        };
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "Invalid email format" });
        };
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email is already registered." });
        };
        const idx=Math.floor(Math.random()*100)+1; // 1-100 included
        const randomAvatar=`https://avatar.iran.liara.run/public/${idx}.png`;

        const newUser = await User.create({
            email,
            password,
            fullName,
            profilePic:randomAvatar
        });

        try{
            await upsertStreamUser({
            id: newUser._id.toString(),
            name: newUser.fullName,
            email: newUser.email,
            image: newUser.profilePic
        });
        console.log(`Stream user created for ${newUser.fullName}`);

        }catch(error){
            console.error("Error syncing with Stream:", error);
        }

        const token =jwt.sign({userId:newUser._id},process.env.JWT_SECRET,{expiresIn:'7d'})
        res.cookie("jwt",token,{
            maxAge:7*24*60*60*1000,
            httpOnly:true,
            sameSite:"strict",
            secure:process.env.NODE_ENV==="production"
        });
        res.status(201).json({sucess:true, user:newUser})
       
        

    }catch(error){
        console.log("Error during signup:", error);
        res.status(500).json({ message: "Internal server error" });
    }
} 
        
export async function login(req, res) {
    try{
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required." });
        };


        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password." });
        };

        const isPasswordCorrect = await user.comparePassword(password);
        if (!isPasswordCorrect) {
            return res.status(401).json({ message: "Invalid email or password." });
        };

        const token =jwt.sign({userId: user._id},process.env.JWT_SECRET,{expiresIn:'7d'})
        res.cookie("jwt",token,{
            maxAge:7*24*60*60*1000,
            httpOnly:true,
            sameSite:"strict",
            secure:process.env.NODE_ENV==="production"
        });
        res.status(201).json({sucess:true, user})



    }catch(error){
        console.log("Error during login:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export function logout(req, res) {
    res.clearCookie("jwt");
    res.status(200).json({ sucess: true, message:"Logged out successfully"});
}   

export async function forgotPassword(req, res) {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ message: "Email is required." });
    }

    try {
        const user = await User.findOne({ email });
        if (!user) {
            // Do not reveal whether the email exists
            return res.status(200).json({ success: true, message: "If that email is registered, you will receive a reset link shortly." });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");
        const resetTokenHash = crypto.createHash("sha256").update(resetToken).digest("hex");

        user.resetPasswordToken = resetTokenHash;
        user.resetPasswordExpires = Date.now() + 60 * 60 * 1000; // 1 hour
        await user.save();

        const resetUrl = `${process.env.CLIENT_URL || "http://localhost:5173"}/reset-password/${resetToken}`;

        // In a real app you'd send an email here. For now, log it so devs can copy.
        console.log("Password reset link:", resetUrl);

        return res.status(200).json({
            success: true,
            message: "If that email is registered, you will receive a reset link shortly.",
        });
    } catch (error) {
        console.error("Error during forgotPassword:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export async function resetPassword(req, res) {
    const { token } = req.params;
    const { password } = req.body;

    if (!password) {
        return res.status(400).json({ message: "Password is required." });
    }

    if (password.length < 8) {
        return res.status(400).json({ message: "Password must be at least 8 characters long." });
    }

    try {
        const resetTokenHash = crypto.createHash("sha256").update(token).digest("hex");

        const user = await User.findOne({
            resetPasswordToken: resetTokenHash,
            resetPasswordExpires: { $gt: Date.now() },
        });

        if (!user) {
            return res.status(400).json({ message: "Reset link is invalid or has expired." });
        }

        user.password = password;
        user.resetPasswordToken = null;
        user.resetPasswordExpires = null;
        await user.save();

        return res.status(200).json({ success: true, message: "Password has been reset successfully. You can now log in." });
    } catch (error) {
        console.error("Error during resetPassword:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export async function onboard(req,res){
    try {
        const userId=req.user._id;

        const{fullName,bio,nativeLanguage,learningLanguage,location}= req.body;
        if(!fullName || !bio || !nativeLanguage || !learningLanguage|| !location){
            return res.status(400).json({message:"All fields are required",
                missingFields:[
                    !fullName && "fullName",
                    !bio && "bio",
                    !nativeLanguage && "nativeLanguage",
                    !learningLanguage && "learningLanguage",
                    !location && "location",
                ].filter(Boolean),
            });
        }
        const updatedUser = await User.findByIdAndUpdate(userId, {
            ...req.body,
            isOnboarded:true,
        },{new:true})
        if(!updatedUser){
            return res.status(404).json({message:"User not found"});
        }
        res.status(200).json({sucess:true, user:updatedUser});

        try {
            await upsertStreamUser({
                id: updatedUser._id.toString(),
                name: updatedUser.fullName,
                image: updatedUser.profilePic || '',
            });
            console.log(`Stream user updated for ${updatedUser.fullName}`);
        } catch (error) {
            console.error("Error syncing with Stream:", error);

        }

    } catch (error) {
        console.error("Error during onboarding:", error);
        res.status(500).json({message:"Internal server error"});
        
    }

}

    