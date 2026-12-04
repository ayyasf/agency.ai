import assets from "../assets/assets"
import ServicesCard from "./ServicesCard"
import Title from "./Title"
import { motion } from "motion/react"


const Services = () => {
    const servicesData =  [
        {
            title : "Advertisting",
            description: "we turn bold ideas into powerful digital solution that connect , engage",
            icon: assets.ads_icon
        },
        {
            title : "content marketing",
            description: "we help you execute your plan and deliver results",
            icon: assets.marketing_icon,
        },
        {
            title : "content writing",
            description: "we help you create a marketing strategy that drives resulte.",
            icon: assets.content_icon,
        },
        {
            title : "Social media",
            description: "we help you build astrong social media presence and engage with your audience.",
            icon: assets.content_icon,
        },
    ]
    return (
        <motion.div
        initial= "hidden"
        whileInView= "visible"
        transition= {{ staggerChildren : 0.2  }}
        viewport={{ once : true}}
        id="services" className="relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 py-16 sm:py-20 text-gray-700 dark:text-white">
            <img src={assets.bgImage2} alt="bgImage2" className=" absolute -top-110 -left-70 -z-1 dark:hidden " />
            <Title title="How can we help?" desc="From stratgey to execution, we craft digital solution that move your business forward."/>
            <div className=" flex flex-col md:grid grid-cols-2">
                {servicesData.map(( services , index)=>(
                    <ServicesCard key={index} services={services} index={index} />
                )

                )}
            </div>
    </motion.div>
    )
}

export default Services
