import React, { useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const ProjectForm = () => {

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    domain: "",
    projectType: "",
    message: "",
  });


  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

  };


const handleSubmit = async (e) => {

  e.preventDefault();

  setLoading(true);

  try {

    await fetch(

      "https://script.google.com/macros/s/AKfycbzah_4lWzFPQ7LatdOK-Etaf09vP6RNhrrl5nmIIJiIVcsJgAIfYUGRY1yFV2VSX9Anew/exec",

      {

        method: "POST",

        mode: "no-cors",

        body: JSON.stringify(form)

      }

    );

    alert("Project Submitted Successfully!");

    setForm({

      name: "",
      email: "",
      phone: "",
      college: "",
      domain: "",
      projectType: "",
      message: ""

    });

  }

  catch(error){

    console.log(error);

    alert("Submission Failed");

  }

  setLoading(false);

};


  return (

<div className="xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden">


<motion.div

variants={slideIn("left","tween",0.2,1)}

className="flex-[0.75] bg-black-100 p-8 rounded-2xl"

>


<p className={styles.sectionSubText}>
Share your project idea
</p>


<h3 className={styles.sectionHeadText}>
Project Request Form
</h3>



<form

onSubmit={handleSubmit}

className="mt-10 flex flex-col gap-5"

>


<input

type="text"

name="name"

value={form.name}

onChange={handleChange}

placeholder="Student Name"

required

className="bg-tertiary py-4 px-6 rounded-lg text-white outline-none"

 />


<input

type="email"

name="email"

value={form.email}

onChange={handleChange}

placeholder="Email Address"

required

className="bg-tertiary py-4 px-6 rounded-lg text-white outline-none"

/>



<input

type="text"

name="phone"

value={form.phone}

onChange={handleChange}

placeholder="Phone Number"

required

className="bg-tertiary py-4 px-6 rounded-lg text-white outline-none"

/>



<input

type="text"

name="college"

value={form.college}

onChange={handleChange}

placeholder="College Name"

required

className="bg-tertiary py-4 px-6 rounded-lg text-white outline-none"

/>




<select

name="domain"

value={form.domain}

onChange={handleChange}

required

className="bg-tertiary py-4 px-6 rounded-lg text-white outline-none"

>

<option value="">Select Domain</option>

<option>Artificial Intelligence</option>

<option>Machine Learning</option>

<option>Deep Learning</option>

<option>Data Science</option>

<option>IoT</option>

<option>Cyber Security</option>

<option>Cloud Computing</option>

<option>Web Development</option>

<option>Mobile App Development</option>

<option>Embedded Systems</option>

<option>PCB Design</option>

</select>




<select

name="projectType"

value={form.projectType}

onChange={handleChange}

required

className="bg-tertiary py-4 px-6 rounded-lg text-white outline-none"

>

<option value="">Project Type</option>

<option>IEEE</option>

<option>Non IEEE</option>

<option>Mini Project</option>

<option>Major Project</option>

<option>Research Paper</option>

</select>




<textarea

rows="6"

name="message"

value={form.message}

onChange={handleChange}

placeholder="Describe your project requirements..."

required

className="bg-tertiary py-4 px-6 rounded-lg text-white outline-none"

/>




<button

type="submit"

className="bg-[#915EFF] py-3 px-8 rounded-xl text-white font-bold"

>

{loading ? "Submitting..." : "Submit Project"}

</button>


</form>

</motion.div>



<motion.div

variants={slideIn("right","tween",0.2,1)}

className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]"

>

<EarthCanvas/>

</motion.div>



</div>

  );

};

export default SectionWrapper(ProjectForm, "project");