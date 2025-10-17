import React from 'react'
import Swal from 'sweetalert2'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box'
import Container from 'react-bootstrap/esm/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Link } from 'react-router-dom';


function LandingPage() {
//     const handleAlert=()=>{
//   Swal.fire({
//   title: 'Error!',
//   text: 'Do you want to continue',
//   icon: 'error',
//   confirmButtonText: 'Cool'
// })
//     }
  return (
    <div>
      <div style={{backgroundImage:"url('https://cdn.pixabay.com/photo/2017/09/25/17/25/chart-2785920_1280.jpg')",width:'100%',height:'650px',
backgroundRepeat: "no-repeat",
backgroundPosition: "buttom",backgroundSize: "cover",backgroundAttachment:'fixed', position:"relative"
}}>
  <div  style={{  borderRadius: "10px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
      backgroundColor: "rgba(255,255,255,0.7)",
      width: "30%",
      padding: "20px",
      position: "absolute",
      top: "50%",
      left: "60%",
      transform: "translate(-50%, -50%)",
      textAlign: "center"}}><h3 style={{paddingBottom:"10px"}}>Designed to get hired</h3>
      <p>Your kills,your story,your next job
        - all in one.</p>
        <Link to={'/resume'}>
        <Button variant="contained" sx={{ backgroundColor: "#233981ff" }}>MAKE YOUR RESUME</Button></Link>
        </div>
    
      </div>
      

      <div>
        <h2 className='text-center mt-5 mb-5'>Tools</h2><br />
        <Stack direction="row" className='ms-5 ' spacing={2}>
  <Box><h4 className='ms-5'>Resume</h4>
          <p className='ms-5'>Create unlimited new resume and easily edit them afterwards.</p>
          <h4 className='ms-5'>Cover Letters</h4>
          <p className='ms-5'>Easily write professional cover latters.</p>
          <h4 className='ms-5'>Jobs</h4>
          <p className='ms-5'>Automatically receive new and relevant job postings.</p>
          <h4 className='ms-5'>Application</h4>
          <p className='ms-5'>Effortlessly manage and track your job application in an organized manner.</p></Box>
  <Box className='ms-5'  style={{backgroundImage:"url('https://cdn.pixabay.com/photo/2019/03/08/22/09/cv-4043315_1280.png')",width:"800px",height:'500px', backgroundSize: "contain", backgroundRepeat:"no-repeat",backgroundPosition:"center"}}></Box>
 
</Stack>
     </div> 

  <section>
      <div className='mt-5' style={{backgroundImage:"url('https://cdn.pixabay.com/photo/2020/07/08/04/12/work-5382501_1280.jpg')",width:"100%",height:"700px",backgroundAttachment:'fixed',backgroundPosition:'center',backgroundRepeat:'no-repeat',backgroundSize:'cover'}}>
         </div>
         </section> 

<section>
      <div>
        <h2 className='text-center m-5'>Testimony</h2>
        
        <Container>
          <Row className='mb-5'>
            <Col >
            <h4 className='mb-5'>Trusted by professionals worldwide.</h4>
            <p>At LiveCareer, we don't just help you create résumés - we help you land the job.
               Whether you're a seasoned professional or just starting out, our tools are designed to get results. <br /><br />
            In fact, users who used LiveCareer reported getting hired an average of 48 days faster. Based on a survey of 258 users. <br /><br />
            Join thousands of job-seekers who've fast-tracked their careers with a résumé that truly stands out.</p>
            </Col>
            <Col style={{right:'10%'}}>
            <Row className='text-end m-5'>
              <Col><div style={{backgroundImage:"url('https://th.bing.com/th/id/OIP.rfKj4aHatqjR-52ikjNm8AHaLG?w=120&h=182&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3')",width:'100%',height:'200px',backgroundPosition:'center'}}></div></Col>
                <Col><div style={{backgroundImage:"url('https://th.bing.com/th/id/OIP.YfJ0cMePtpl7x32UQSW-xQHaKX?w=126&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7')",width:'100%',height:'200px',backgroundPosition:'center'}}></div></Col>
                 <Col><div style={{backgroundImage:"url('https://th.bing.com/th/id/OIP.AHzWEYD3YgWmfjc0XFAoEgHaHa?w=182&h=182&c=7&r=0&o=5&dpr=1.3&pid=1.7')",width:'100%',height:'200px',backgroundPosition:'center'}}></div></Col>
                  <Col><div style={{backgroundImage:"url('https://th.bing.com/th/id/OIP.pBUER9yJwI91QV_4xglM6wHaHa?w=195&h=195&c=7&r=0&o=5&dpr=1.3&pid=1.7')",width:'100%',height:'200px',backgroundPosition:'center'}}></div></Col>
            </Row>

            


            </Col>
          </Row>
        </Container>
      </div>
      </section>


   {/* <h1>App Component</h1>
   <Stack spacing={2} direction="row">
      <Button variant="text">Text</Button>
      <Button variant="contained">Contained</Button>
      <Button onClick={handleAlert} variant="outlined">Outlined</Button>
    </Stack> */}
    </div>
  )
}


export default LandingPage
