function CVdisplay(props: any) {
    return (
        <div className="flex flex-row bg-slate-100 h-[93%] min-w-[45rem] text-black rounded-3xl shadow-lg ease-in-out shadow-blue-400 transition hover:-translate-y-0.5 hover:scale-105 duration-300">
            <div className="flex flex-col items-center bg-sky-900 w-1/3 rounded-l-2xl text-white">
                <img src={`src/Images/${props.image}`} alt="Profile image not available" className="rounded-full object-top object-cover w-32 h-32 mt-2"/>
                <p className="ml-1 text-lg mt-1 font-[580] tracking-wider">Phone Number</p>
                <div className="border-b border-slate-400 w-[80%] my-[3px]" />
                {props.phoneNumbers && props.phoneNumbers.map((phoneNumber:string,index:number)=>(
                    <p key={index}>{phoneNumber}</p>
                ))}
                <p className="ml-1 text-lg mt-1 font-[580] tracking-wider">Skills</p>
                <div className="border-b border-slate-400 w-[80%] my-[3px]" />
                {props.skills && props.skills.map((skill:string,index:number)=>(
                    <p className="line-clamp-1" key={index}>{skill}</p>
                ))}
                <p className="ml-1 text-lg mt-1 font-[580] tracking-wider">Education</p>
                <div className="border-b border-slate-400 w-[80%] my-[3px]" />
                <p className="text-[0.875rem] text-slate-400">{props.education.graduationYear}</p>
                <p className="text-center font-[580]">{props.education.degree}</p>
                <p className="text-[0.875rem] text-slate-300">{props.education.institution}</p>
            </div>
            <div className="flex flex-col w-2/3">
                <p className="mt-1 ml-1 font-black text-2xl tracking-widest">{props.personName}</p>
                {props.positions && props.positions.slice(0,3).map((position:string,index:number)=>(
                    <p key={index} className="ml-1 text-lg font-semibold tracking-wider line-clamp-1">{position}</p>
                ))}
                <p className="line-clamp-4 ml-1 mr-[4px]">{props.about.join(" ")}</p>
                <p className="ml-1 text-lg mt-1 font-semibold tracking-wider">Experience</p>
                <hr className="border-t border-blue-400 mx-1 mt-[3px] mb-[3px]"/>
                {props.experience && props.experience.slice(0,2).map((exp:any)=>(
                    <>
                    <p className="ml-1 text-lg line-clamp-1">{exp.title}</p>
                    <p className="ml-1 line-clamp-1 text-slate-500">{exp.company} from {exp.duration}</p>
                    {exp.responsibilities && exp.responsibilities.slice(0,3).map((responsibility:string,index:number)=>(
                        <p key={index} className={`ml-1 line-clamp-1 ${index===exp.responsibilities.slice(0,3).length-1?'mb-1':''}`}>{responsibility}</p>
                    ))}
                    </>
                ))}
                <p className="ml-1 text-lg mt-1 font-semibold tracking-wider">Certifications</p>
                <hr className="border-t border-blue-400 mx-1 mt-[3px] mb-[3px]"/>
                {props.certifications && props.certifications.map((certification:string,index:number)=>(
                    <p className="line-clamp-1 ml-1" key={index}>{certification}</p>
                ))}
                <p className="ml-1 text-lg mt-1">Interests</p>
                <hr className="border-t border-blue-400 mx-1 mt-[3px] mb-[3px]"/>
                <p className="ml-1">{props.interests.join(', ')}</p>
            </div>
        </div>
    );
}

export default CVdisplay;
