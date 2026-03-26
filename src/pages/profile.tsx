import Profile_template from "../components/Profile_template"
import profileData from "../data/profile_data";
import {useState} from 'react';

export default function Profile(){

    const [profile,setProfile]=useState(profileData)

    function toggle(id:number){
        setProfile((preProfileData) =>{
        return preProfileData.map((item)=>{
            return item.id === id?{...item, isLiked:!item.isLiked} : item
        })
        })
    }

    const profiles = profile.map((item) => (
        <Profile_template key={item.id} {...item} handleClick={()=>toggle(item.id)}/>
    ));

    return(
        <section className={`text-white text-sm flex flex-row items-center h-screen gap-5 ml-2 ${profiles.length < 5 ? "justify-center" : ""}`}>
            {profiles}
        </section>
    )
};