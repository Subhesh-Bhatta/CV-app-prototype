import {useState} from 'react'
import exclamationIcon from "../Images/exclamation-warning-round-yellow-icon.svg"
import plusIcon from "../Images/plus-square-icon.svg"

const Form_template = ()=>{
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        about: [''],
        positions:[''],
        education:{degree:'',institution:'',graduationYear:''},
        experience:[{title:'',company:'',duration:'',responsibilities:['']}],
        skills:[''],
        employment: '',
        certifications:[''],
        phoneNumber:[''],
      });
    
      function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        const { name, value} = event.target;
        if (name === 'about' || name === 'positions' || name === 'skills' || name === 'certifications' || name === 'phoneNumber') {
          const index = parseInt(event.target.dataset.index || '0', 10);
          const newArray = [...formData[name]];
          newArray[index] = value;
          setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: newArray,
          }));
        } else {
          setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value,
          }));
        }
      
      }
      
      function handleAddField(fieldName: string, index?: number) {
        setFormData((prevFormData) => {
          if (index !== undefined && fieldName === 'responsibilities') {
            return {
              ...prevFormData,
              experience: prevFormData.experience.map((exp, i) =>
                i === index
                  ? { ...exp, responsibilities: [...exp.responsibilities, ''] }
                  : exp
              ),
            };
          } else if (fieldName === 'experience') {
            return {
              ...prevFormData,
              [fieldName]: [...prevFormData[fieldName], { title: '', company: '', duration: '', responsibilities: [''] }],
            };
          } else {
            return {
              ...prevFormData,
              // @ts-ignore
              [fieldName]: [...prevFormData[fieldName], ''],
            };
          }
        });
      }
      

      function handleEducationChange(property:string, value:string) {
        setFormData((prevFormData) => ({
          ...prevFormData,
          education: {
            ...prevFormData.education,
            [property]: value,
          },
        }));
      }
      
      function handleExperienceChange(experienceIndex: number, property: string, value: string, responsibilityIndex?: number,) {
        setFormData((prevFormData) => ({
          ...prevFormData,
          experience: prevFormData.experience.map((exp, i) =>
            i === experienceIndex
              ? {
                  ...exp,
                  [property]:
                    property === 'responsibilities'
                      ? exp.responsibilities.map((res, j) => (j === responsibilityIndex ? value : res))
                      : value,
                }
              : exp
          ),
        }));
      }
      
    
      
      function handleSubmit(event: any) {
        event.preventDefault();
        // submitToApi(formData)
        //TODO: Also join first name and last name with a space in between before sending it to api
        //TODO: Also check the about array and remove all empty items
        console.log(formData);
      }

    return(
        <div className='absolute flex flex-col bg-black w-[60%] h-[calc(100%-2rem)] rounded-2xl text-black overflow-y-auto shadow-lg shadow-blue-500 ease-in-out transition hover:-translate-y-0.5 hover:scale-[1.02] duration-300'>
            <p className='relative flex justify-center text-3xl text-white font-black'>CV FORM</p>
            <form onSubmit={handleSubmit}>
                <div className='bg-green-700 p-1 m-1 rounded-lg'>
                  <div className='grid grid-cols-2 gap-x-2 mt-2'>
                      <input
                      type="text" 
                      placeholder="First Name" 
                      onChange={handleChange}
                      name='firstName'
                      value={formData.firstName}
                      className='ml-2 border p-1'
                      />

                      <input
                      type="text" 
                      placeholder="Last Name" 
                      onChange={handleChange}
                      name='lastName'
                      value={formData.lastName}
                      className='mr-2 border p-1'
                      />
                  </div>
                  <div className='ml-2 mr-2 mt-1 flex flex-row items-center h-4'>
                      <img src={exclamationIcon} alt="!" className='h-full mr-1'/>
                      <p className='text-amber-500 line-clamp-2'>You can enter your middle name (if any) in any one of the name fields, but don't repeat it. </p>
                  </div>
                </div>

                <div className='flex flex-row  mt-3 ml-1 items-center bg-cyan-600 m-1 p-1 rounded-lg'>
                    <label htmlFor="email">Email:</label>
                    <input 
                    type="email"
                    placeholder='Email'
                    onChange={handleChange}
                    name='email'
                    value={formData.email}
                    className='border ml-1 p-[6px] w-3/5'/>
                </div>
                
                <div className='p-1 m-1 mt-2 bg-red-600 rounded-lg'>
                  <p className='ml-1 mt-1'>Name down the positions you have worked in:</p>
                  {formData.positions.map((text, index) => (
                    <div key={index}>
                      <input
                        placeholder='Position'
                        value={text}
                        onChange={handleChange}
                        data-index={index}
                        name='positions'
                        className='ml-1 mt-[2px] p-[1px] border w-[30rem] overflow-hidden whitespace-nowrap'
                      />

                      {index === formData.positions.length - 1 && (
                        <img src={plusIcon} id = 'plus' alt='Add a field' onClick={()=> handleAddField('positions')} />
                      )}
                    </div>
                  ))}
                </div>

                <div className='bg-orange-600 p-1 m-1 rounded-lg'>
                  <p className='ml-1 mt-1'>About:</p>
                  {formData.about.map((text, index) => (
                      <div key={index}>   
                          <textarea
                          rows={1}
                          value={text}
                          onChange={handleChange}
                          data-index={index}
                          name='about'
                          className='ml-1 mt-[2px] p-[1px] border w-[calc(100%-1rem)] overflow-hidden whitespace-nowrap'
                          />
                      
                          {index === formData.about.length - 1 && (
                              <img src={plusIcon} id = 'plus' alt='Add a field' onClick={()=> handleAddField('about')} />
                          )}
                      </div>
                  ))}
                </div>

                    

                <fieldset className='ml-1 mt-2 flex flex-row bg-green-700 p-1 m-1 rounded-lg'>
                    <div>
                      <legend className='text-lg font-[550]'>Current employment status:</legend>
                    </div>
                    
                    <div className='flex flex-row justify-between w-2/5 ml-4'>
                      <div>
                        <input type="radio"
                        id='unemployed'
                        name='employment'
                        value='unemployed'
                        checked={formData.employment === "unemployed"}
                        onChange={handleChange}
                        />
                        <label htmlFor="unemployed">Unemployed</label>
                      </div>

                      <div>
                        <input type="radio"
                        id='part-time'
                        name='employment'
                        value='part-time'
                        checked={formData.employment === "part-time"}
                        onChange={handleChange}
                        />
                        <label htmlFor="part-time">Part-time</label>
                      </div>

                      <div>
                        <input type="radio" 
                        id="full-time"
                        name='employment'
                        value='full-time'
                        checked={formData.employment === "full-time"}
                        onChange={handleChange}
                        />
                        <label htmlFor="full-time">Full-time</label>
                      </div>
                    </div>
                </fieldset>

                <div className='bg-cyan-600 m-1 p-1 rounded-lg'>
                  <p className='ml-1 mt-1 text-lg'>Education <span className='text-amber-500'>(Please only list your latest or most prolific academic achievement )</span></p>
                  <div className='flex flex-col ml-3 mr-1 mt-1 space-y-1'>
                    <div className='flex flex-row items-center'>
                      <p>Name of your degree:</p>
                      <input
                        placeholder='Masters in Data Science and Business Mathematics'
                        value={formData.education.degree}
                        onChange={(e) => handleEducationChange('degree', e.target.value)}
                        className='ml-1 mt-[2px] p-[1px] flex-grow border overflow-hidden whitespace-nowrap'
                      />
                    </div>

                    <div className='flex flex-row items-center'>
                      <p>Institution you graduated from:</p>
                      <input
                        placeholder='Oxford University'
                        value={formData.education.institution}
                        onChange={(e) => handleEducationChange('institution', e.target.value)}
                        className='ml-1 mt-[2px] p-[1px] flex-grow border overflow-hidden whitespace-nowrap'
                      />
                    </div>
                    
                    <div className='flex flex-row items-center'>
                      <p>Graduation year:</p>
                      <input
                        placeholder='2012'
                        value={formData.education.graduationYear}
                        onChange={(e) => handleEducationChange('graduationYear', e.target.value)}
                        className='ml-1 mt-[2px] p-[1px] flex-grow border overflow-hidden whitespace-nowrap'
                      />
                    </div>
                  </div>
                </div>
                
                <div className='p-1 m-1 bg-red-600 rounded-lg'>
                  <p className='ml-1 mt-1'>Skills:</p>
                  {formData.skills.map((text, index) => (
                      <div key={index}>   
                          <input
                          placeholder='Skill'
                          value={text}
                          onChange={handleChange}
                          data-index={index}
                          name='skills'
                          className='ml-1 mt-[2px] p-[1px] border w-[20rem] overflow-hidden whitespace-nowrap'
                          />
                      
                          {index === formData.skills.length - 1 && (
                              <img src={plusIcon} id = 'plus' alt='Add a field' onClick={()=> handleAddField('skills')} />
                          )}
                      </div>
                  ))}
                </div>

                <div className='bg-orange-600 p-1 m-1 rounded-lg'>
                  <p className='ml-1 mt-2'>List down your experience(s):</p>
                  {formData.experience.map((experiences,index)=>(
                    <div key={index}>
                      <div className='flex flex-col ml-3 mr-1 space-y-1 bg-green-700 p-1 m-1 rounded-lg'>

                        <div className='flex flex-row items-center'>
                          <p>Position you worked as:</p>
                          <input
                            type="text"
                            placeholder='Senior Data Scientist'
                            value={formData.experience[index].title}
                            onChange={(e)=>handleExperienceChange(index,'title',e.target.value)}
                            className='ml-1 mt-[2px] p-[1px] flex-grow border overflow-hidden whitespace-nowrap'
                          />
                        </div>

                        <div className='flex flex-row items-center'>
                          <p>Company you worked at:</p>
                          <input 
                            placeholder='ABC Company'
                            value={formData.experience[index].company}
                            onChange={(e)=>handleExperienceChange(index,'company',e.target.value)}
                            className='ml-1 mt-[2px] p-[1px] flex-grow border overflow-hidden whitespace-nowrap'
                          />
                        </div>

                        <div className='flex flex-row items-center'>
                          <p>Duration you worked in the compnay for (from-to):</p>
                          <input 
                            placeholder='2012-2015 or current'
                            value={formData.experience[index].duration}
                            onChange={(e)=>handleExperienceChange(index,'duration',e.target.value)}
                            className='ml-1 mt-[2px] p-[1px] flex-grow border overflow-hidden whitespace-nowrap'
                          />
                        </div>

                        <p>Your responsibilities in that company:</p>
                        {experiences.responsibilities.map((text: string, _index: number) => (
                          <div key={_index}>
                            <textarea
                              rows={1}
                              value={text}
                              onChange={(e) => handleExperienceChange(index, 'responsibilities', e.target.value, _index)}
                              data-index={_index}
                              name="responsibilities"
                              className="ml-1 mt-[2px] p-[1px] border w-[calc(100%-1rem)] overflow-hidden whitespace-nowrap"
                            />

                            {_index === experiences.responsibilities.length - 1 && (
                              <img
                                src={plusIcon}
                                id="plus"
                                alt="Add a field"
                                onClick={() => handleAddField('responsibilities', index)}
                              />
                            )}
                          </div>
                        ))}
                      </div>

                      {index === formData.experience.length - 1 && (
                      <img
                        src={plusIcon}
                        id="plus"
                        alt="Add a field"
                        onClick={() => handleAddField('experience', index)}
                      />
                    )}
                  </div>
                  ))}
                </div>

                <div className='bg-cyan-600 m-1 p-1 rounded-lg'>
                  <p className='ml-1 mt-1'>Certifications:</p>
                  {formData.certifications.map((text, index) => (
                      <div key={index}>   
                          <input
                          placeholder='Business Analysis Professional (CBAP)'
                          value={text}
                          onChange={handleChange}
                          data-index={index}
                          name='skills'
                          className='ml-1 mt-[2px] p-[1px] border w-[20rem] overflow-hidden whitespace-nowrap'
                          />
                      
                          {index === formData.certifications.length - 1 && (
                              <img src={plusIcon} id = 'plus' alt='Add a field' onClick={()=> handleAddField('certifications')} />
                          )}
                      </div>
                  ))}
                </div>

                <div className='p-1 m-1 bg-red-600 rounded-lg'>
                  <p className='ml-1 mt-1'>Phone Number:</p>
                  {formData.phoneNumber.map((text, index) => (
                      <div key={index}>   
                          <input
                          placeholder='9041323212'
                          value={text}
                          onChange={handleChange}
                          data-index={index}
                          name='phoneNumber'
                          className='ml-1 mt-[2px] p-[1px] border w-[20rem] overflow-hidden whitespace-nowrap'
                          />
                      
                          {index === formData.phoneNumber.length - 1 && (
                              <img src={plusIcon} id = 'plus' alt='Add a field' onClick={()=> handleAddField('phoneNumber')} />
                          )}
                      </div>
                  ))}
                </div>
                <div className='mb-1 mt-1 ml-1 flex flex-row justify-center'>
                  <button className='bg-orange-700 rounded-lg shadow-lg border p-1 text-lg font-black hover:bg-orange-800 active:bg-orange-900'>Submit</button>
                </div>
            </form>
        </div>
    )
}

export default Form_template;