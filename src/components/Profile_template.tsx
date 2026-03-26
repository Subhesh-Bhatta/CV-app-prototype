import envelopeIcon from "../Images/envelope-icon.svg"
import linkedinIcon from "../Images/linkedin-square-icon.svg"
import facebookIcon from "../Images/facebook-messenger-black-icon.svg"
import twitterIcon from "../Images/twitter-square-icon.svg"
import githubIcon from "../Images/github-icon.svg"
import emptyHeartIcon from "../Images/heart-thin-icon.svg"
import filledHeartIcon from "../Images/red-heart-icon.svg"
import CVdisplay from "./CV-display"
import {useState} from 'react'
import cvData from "../data/cv_data"

const Profile_template = (props: any) => {

  const [CV, setCV] = useState(false);
  const [isHeartHovered, setHeartHovered] = useState(false);
  function handleClick() {
    setCV((prevCV) => !prevCV);
  }

  const CV_card = cvData.find((item) => props.id === item.id);

  return (
    <>
      <div className={`flex flex-col rounded-2xl w-[18%] min-w-[18%] shadow-xl ${isHeartHovered ? 'shadow-red-400' : 'shadow-blue-900'} ease-in-out transition hover:-translate-y-0.5 hover:scale-105 duration-300`}>
        <img
          src={`src/Images/${props.image}`}
          alt="Profile pic not available"
          className="rounded-t-2xl object-cover w-full h-[200px] object-top"
        />
        <div className="flex flex-col w-full h-3/5 bg-slate-900 pt-2 rounded-b-2xl">
          <div className="flex flex-row">
            <div className="flex flex-col items-center w-10/12">
              <h1 className="text-xl font-semibold tracking-wider">
                {props.personName}
              </h1>
              {props.positions &&
                props.positions.map((position: string, index: number) => (
                  <h2 key={index}>{position}</h2>
                ))}
            </div>
            <div className="flex flex-col w-1/6">
              <img src={props.isLiked?filledHeartIcon:emptyHeartIcon} alt="Heart icon didn't load" className="cursor-pointer mt-3 h-1/3 ease-in-out transition hover:-translate-y-1.5 hover:scale-150 duration-300" onMouseEnter={()=>setHeartHovered(true)} onMouseLeave={()=>setHeartHovered(false)} onClick={props.handleClick}/>
            </div>
          </div>
          <div className="flex flex-row h-5 justify-between mt-3 items-center">
            <button className="bg-slate-100 ml-3 gap-1 hover:bg-slate-300 active:bg-slate-400 cursor-pointer">
              <img
                src={envelopeIcon}
                alt="Envelope icon not loading"
                className="h-1/3"
              />
              <h2 className="text-black">Email</h2>
            </button>
            <button className="bg-[#3b3db8] hover:bg-[#20215b] active:bg-[#10102b] mr-3 gap-1 cursor-pointer">
              <img
                src={linkedinIcon}
                alt="Linked icon not loading"
                className="h-1/2"
              />
              <h2>LinkedIn</h2>
            </button>
          </div>
          <div className="About flex flex-col mt-2 ml-1 mr-1">
            <h2>About</h2>
            {props.about &&
              props.about.map((info: string, index: number) => (
                <h3 key={index}>{info}</h3>
              ))}
          </div>
          <div className="Interests flex flex-col mt-2 ml-1 mr-1">
            <h2>Interests</h2>
            <h3>{props.interests && props.interests.join(", ")}</h3>
          </div>
          <div className="foot-icons flex flex-row mt-2 justify-center items-center gap-3 mb-2">
            <img
              src={twitterIcon}
              alt="Twitter icons has not loaded"
              className="w-1/12 cursor-pointer"
            />
            <img
              src={facebookIcon}
              alt="Facebook icons has not loaded"
              className="w-1/12 cursor-pointer"
            />
            <img
              src={githubIcon}
              alt="GitHub icons has not loaded"
              className="w-1/12 cursor-pointer"
            />
          </div>
          <div className="">
              <button className="rounded-b-2xl w-full pt-[3px] pb-[4px] bg-blue-400 transition-all ease-in-out hover:-translate-y-0.5 hover:scale-105 hover:bg-indigo-500 duration-300 active:bg-blue-800" onClick={handleClick}>{CV?'Hide':'View'} CV</button>
          </div>
        </div>
      </div>
      {CV && CV_card && <CVdisplay key={CV_card.id} {...CV_card}/>}
    </>
  );
};

export default Profile_template;
