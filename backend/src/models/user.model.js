import mongoose, {Schema} from "mongoose";


const userSchema = new Schema(
    {
        name: {type: String, required: true},
        username: {type: String, required: true, unique: true},
        password: {type: String, required: true},
        token: {type: String} 
    }
)

const User = mongoose.model("User", userSchema);

// export {user};



const meetingSchema = new Schema(
    {
        user_id:{type: String},
        meetingCode:{type: String, required: true},
        date:{type: Date, default: Date.now, required: true}
    }
)

const Meeting = mongoose.model("Meeting", meetingSchema);

export {User, Meeting};