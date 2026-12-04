import assets from "../assets/assets"
import Title from "./Title"
import { motion } from "motion/react"

const ContactUs = () => {
    return (
        <motion.div
        initial= "hidden"
        whileInView= "visible"
        transition= {{ staggerChildren : 0.2  }}
        viewport={{ once : true}}
        id="contact-us" className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 py-16 sm:py-20 text-gray-700 dark:text-white"> 
            <Title  title="Reach out to us" desc="From strategy to execuation, we craft digital solution that move your business forWard."/>
            <motion.form
            initial= {{opacity  : 0, y: 30  }}
            whileInView= {{opacity  : 1 , y: 0  }}
            transition= {{ duration : 0.5 , delay : 0.4 }}
            viewport={{ once : true}}
            className="grid sm:grid-cols-2 gap-2 sm:gap-5 max-w-2xl w-full
            " >
                <div>
                    <p className="mb-2 text-sm font-medium">Your name</p>
                    <div className="flex pl-3 rounded-lg border border-grey-300 dark:border-gray-600 ">
                        <img src={assets.person_icon} alt="person_icon"  />
                        <input  type="text" placeholder="Enter your name " className=" w-full p-3 text-sm outline-none" required />
                    </div>
                </div>
                <div>
                    <p className="mb-2 text-sm font-medium">Email id</p>
                    <div className="flex pl-3 rounded-lg border border-grey-300 dark:border-gray-600 ">
                        <img src={assets.email_icon} alt="email_icon"  />
                        <input name="email" type="email" placeholder="Enter your email" className=" w-full p-3 text-sm outline-none" required />
                    </div>
                </div>
                <div className=" sm:col-span-2">
                    <p className="mb-2 text-sm font-medium">Message</p>
                    <textarea name="message" rows={8} placeholder="Enter your message "className="w-full p-3 text-sm outline-none rounded-lg border border-grey-300 dark:border-gray-600" />
                </div>
                <button type="submit" className=" w-max flex  items-center gap-2 bg-primary text-white px-9 py-3 rounded-full cursor-pointer hover:scale-103 transition-all">
                    Submit <img src={assets.arrow_icon} alt="arrow_icon"  className=" w-4"
                    />
                </button>
            </motion.form>
            
        </motion.div>
    )
}

export default ContactUs
