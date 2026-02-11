import {useState} from 'react'

const Problem3 = () => {

const [formData, setFormData] = useState({
    email:'',
    password:''
});
const [errors, setErrors] = useState({
    email:'',
    password:''
});

const validate = () =>{
    const newErrors = {};
    if(!formData.email.includes('@')){
        newErrors.email = 'Invalid email address';
    }
    if (formData.password.length <8){
        newErrors.password = 'Password must be atleast 8 Characters';
    }
    return newErrors;
}

const handleSubmit = (e) =>{
    e.preventDefault();
    const newErrors = validate();
    if(Object.keys(newErrors).length>0){
        setErrors(newErrors);
    }
    else{
        console.log("Form Submitted:", formData);
    }
}

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input 
          type="email" 
          placeholder="Email" 
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
        {errors.email && <span className="error">{errors.email}</span>}
        <input 
          type="password" 
          placeholder="Password" 
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
        />
        {errors.password && <span className="error">{errors.password}</span>}
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default Problem3
