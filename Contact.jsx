import React from 'react'
import './Contact.css'
import msg from '../assets/msg-icon.png'
import mail from '../assets/mail-icon.png'
import phone from '../assets/phone-icon.png'
import location from '../assets/location-icon.png'
import arrow from '../assets/white-arrow.png'

const Contact = () => {
 
        const [result, setResult] = React.useState("");
      
        const onSubmit = async (event) => {
          event.preventDefault();
          setResult("Sending....");
          const formData = new FormData(event.target);
      
          formData.append("access_key", "48e5da01-95c0-43d3-aa9f-a919698004bb");
      
          const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
          });
      
          const data = await response.json();
      
          if (data.success) {
            setResult("Form Submitted Successfully");
            event.target.reset();
          } else {
            console.log("Error", data);
            setResult(data.message);
          }
        };
    
  return (
    <div className='contact'>
        <div className='contact-col'>
            <h3>Send us Message <img src={msg}/></h3>
            <p>Feel free to reach out through contact form or find our contact 
            information below.Your feedback,suggestions and questions are 
            important to us as we strive to provide exceptional service to our 
            university community</p>
            <ul>
                <li><img src={mail}/>Contact@edureka.dev</li>
                <li><img src={phone}/>+1 123-456-789</li>
                <li><img src={location}/>77 Massachusetts Ave,Ohio <br/>MA 02139, United States</li>
            </ul>
        </div>
        <div className='contact-col'>
            <form onSubmit={onSubmit}>
            <label>Your name</label>
            <input type='text' name='name'placeholder='Enter your name' required/>
            <label>Phone Number</label>
            <input type='tel' name ='phone' placeholder='Enter your phone number' required/>
            <label>Write your messages here</label>
            <textarea name='message'rows='6' placeholder='Enter your message' required/>
            <button type='submit' className='btn dark-btn'>Submit now 
            <img src={arrow}/></button>
            </form>
            <span>{result}</span>
        </div>
      
    </div>
  )
}

export default Contact
