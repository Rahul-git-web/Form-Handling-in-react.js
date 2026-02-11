import {useState} from 'react'

const Problem1 = () => {
const [formData, setFormData] = useState({
    email:'',
    password:''
})
const handleChange = (e)=>{
    setFormData({
        ...formData,
        [e.target.name]:e.target.value
    })
};

const handleSubmit = (e)=>{
    e.preventDefault();
    console.log("Form Submitted:", formData);
};

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input 
          type="email" 
          name="email" 
          value={formData.email} 
          onChange={handleChange}
        />
        <input 
          type="password" 
          name="password" 
          value={formData.password} 
          onChange={handleChange}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default Problem1
