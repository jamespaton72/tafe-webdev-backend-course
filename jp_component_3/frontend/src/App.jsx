/************************************************************************************
// TAFE Assignment - Component-1 React Application to show courses from MicroCourses
************************************************************************************/
import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useParams, Outlet } from 'react-router-dom'; //R

import MicroCoursesImg from './assets/microcourses.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || "";

// Setup static array of the offered courses
  const coursesData = [
    {
      id: 1, // Unique ID for the React 'key' prop
      title: "Maths",
      category: "S.T.E.M.",
      instructor: "Mr Smith",
      short_desc: "Learn mathamatics with us.. and have an AMAZING time!.. This is a great course which will set you up for success in Mathamatics!",
      full_desc: "Learn addition, subtraction, division, multiplication and even the Pythagorean theorem.. and have an AMAZING time!.. As they say, a good knowledge of maths is the key to success and happiness, so what are you waiting for, click the Enrole button and join our course!",
      hrs_to_complete: 40,
      modules: ["Addition", "Subtraction", "Multiplication", "Division", "Differential Calculus"]
    },
    {
      id: 2,
      title: "English Literature",
      category: "Humanities",
      instructor: "Mrs Jones",
      short_desc: "Learn about great literary figures. In this class we will read a lot of books and talk about them..",
      full_desc: "Learn about the works of some of the great literary figures of English literature including Shakespere, Chaucer and Orwell. If you like reading, writing and talking about literature, this is definitely the course for you... What are you waiting for? Apply now!",
      hrs_to_complete: 32,
      modules: ["Shakespere", "Chaucer", "Orwell"]
    },
    {
      id: 3,
      title: "French",
      category: "Languages",
      instructor: "Mme Tussaud",
      short_desc: "Come and study the French language with us..",
      full_desc: "Parlez vous Francais? If not, why not come and study it with us.. Ever dreamed of strolling the Champs Elysee under the Eiffel tower, then ordering a croissant and a red wine at a Parisian cafe? If this is you then - N'hesitez pas! Enrole Now!",
      hrs_to_complete: 48,
      modules: ["Les A, B et C", "Les Nombres", "La Grammaire"]
    }
  ];

//
// Component for shared content - basically top and bottom of the webpage
//
function SharedContent() {
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={MicroCoursesImg} className="base" width="200" height="88" alt="" />
        </div>
        <div>
          <h1 style={{ fontFamily: "'Bradley Hand', 'Brush Script MT', cursive" }}>Study with us and change your life!!!</h1>
        </div>
      </section>

    
      <Outlet />


      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Links</h2>
          <p>Find more information about the technology used to build this site</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more about React
              </a>
            </li>
          </ul>
        </div>
        
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

//
// Homepage content - list of courses
//
function HomePage() {

  //SERVER-INTEGRATION
  const [backendData, setBackendData] = useState([{}])

  // Fetch
  useEffect(() => {
      fetch(`${API_URL}/courses`).then(
        response => response.json()
      ).then(
        data => {
          setBackendData(data)
        }
      )
  }, []) // empty array means only run on first render of the component

  // render the HomePage component
  return (
    <>

      {/* Itterate the coursesData array and call Course sub component for each one*/}

      {/* THIS IS THE OLD WAY... 
      {coursesData.map((course) => (
        <Course
          key={course.id} // Essential for React's rendering performance
          course_id={course.id}
          course_title={course.title}
          course_short_desc={course.short_desc}
          course_hrs_to_complete={course.hrs_to_complete}
          course_hrs_to_modules={course.modules}
        />
      ))}

      */}

      {(typeof backendData.courses === 'undefined') ? (
        <p>Loading...</p>
      ) : (
        backendData.courses.map((course, i) => (
          <Course
            key={course._id} // Essential for React's rendering performance
            course_id={course._id}
            course_title={course.title}
            course_short_desc={course.short_desc}
            course_hrs_to_complete={course.hrs_to_complete}
            course_hrs_to_modules={course.modules}
          />
        ))
      )}
      
    </>
  )
}

//
// Child component of Homepage that shows an individual course
//
function Course(props) {
  const course_id = props.course_id;
  const course_title = props.course_title;
  const course_short_desc = props.course_short_desc;
  const course_hrs_to_complete = props.course_hrs_to_complete;

  // Resolve path to course image
  //const course_image_url = `/${course_id}/course_image.jpg`;
  const course_image_url = `/generic_course_image.jpg`;

  return (
    <div className="course" style={{ border: "1px solid #ccc", padding: "10px"}}>
      <div>
        <h2>{course_title}</h2>
        <p>{course_short_desc}</p>
        <p className="p-small">{course_hrs_to_complete} hours of study</p>
        <div>
          <Link to={`/item/${course_id}`} style={{ fontSize: '18px' }}>
                More Information
          </Link>
        </div>
      </div>
      
    </div>
  );
}

//
// Detail Page - for showing a single course in more detail
//
function DetailPage() {
  
  // useParams gets the ":id" from the browser's URL address bar
  const { id } = useParams();
  const bla = 'bla bla bla';

  /* STATIC STUFF .....

  // find the course from the ID
  const course = coursesData.find((item) => String(item.id) === id);
  if (!course) {
    return <h2>Course not found!</h2>;
  }

  const key=course.id // Essential for React's rendering performance
  const course_id=course.id;
  const course_title=course.title
  const course_short_desc=course.short_desc
  const course_full_desc=course.full_desc
  const course_hrs_to_complete=course.hrs_to_complete
  const course_modules=course.modules
  const course_instructor=course.instructor

  */

  // Resolve path to course image
  //const course_image_url = `/${course_id}/course_image.jpg`;
  const course_image_url = `/generic_course_image.jpg`;

  //SERVER-INTEGRATION
  const [backendData, setBackendData] = useState([{}])

  // Fetch
  useEffect(() => {
      fetch(`${API_URL}/course/${id}`).then(
        response => response.json()
      ).then(
        data => {
          setBackendData(data)
        }
      )
  }, []) // empty array means only run on first render of the component

  return (
    <div className="course" style={{ border: "1px solid #ccc", padding: "10px"}}>

      {(typeof backendData.course === 'undefined') ? (
        <p>Loading...</p>
      ) : (
          <>
          <div>
            <h2>{backendData.course.title}</h2>

            <p>{backendData.course.full_desc}</p>
            
            <p className="p-small">
              <b>Instructor:</b> {backendData.course.instructor} <b>Modules:</b> {backendData.course.modules?.join(", ")}{" "} <b>Study hours:</b> {backendData.course.hrs_to_complete}
            </p>
            <p>
              <button type="button" onClick={() => alert('TODO: Enrolement logic here..')} className="btn">
                Enrol in this Course
              </button>
            </p>
          </div>
          </>
      )}
    </div>
  );
}

//
// Main APP function defining routes
//
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Route for the Home list page */}
        <Route path="/" element={<SharedContent />} >
          <Route index element={<HomePage />} />
          {/* Route for the dynamic Detail page using a URL parameter (:id) */}
          <Route path="/item/:id" element={<DetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

