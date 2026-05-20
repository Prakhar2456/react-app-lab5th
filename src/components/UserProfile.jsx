import React, {useState, useEffect } from "react";
import InfoCard from "./InfoCard";

function UserProfile(){
    const[user, setUser] = useState({
        name: "Amir",
        role: "Cyber Security Trainer"
    });
    const [showInfo, setShowInfo] = useState(false);
    // Mounting of UserProfile
    useEffect(()=> {
        console.log("UserProfile Mounted");
        return()=> {
            console.log("UserProfile Unmounted");
        };
    },[]);

    const updateUser=()=> {
        setUser({
            name: "Amir Hussain",
            role: "Senior Full Stack Trainer"
        });
    };

    return(
        <div style ={{
            border: "4px solid black",
            padding: "20px",
            width: "350px",
            borderRadius: "10px",
            backgroundColor: "white"

        }}>
            <h2>User Profile</h2>

            <p><strong>Name:</strong>{user.name}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <button onClick={updateUser}>
                Update Profile
            </button>
            <button 
            onClick={()=> setShowInfo(!showInfo)}
            style={{marginLeft: "10px"}}>
                Toggle InfoCard
            </button>
            {/* InfoCard Mounted Inside UserProfile */}
            {showInfo && (
                <InfoCard 
                title = "Additional Info"
                content = {`User ${user.name} works as ${user.role}`}
                />
            )}
        </div>
    );
}

export default UserProfile;