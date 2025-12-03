const AboutMe = () => {
    return (
        <div className="bg-amber-100 dark:bg-[#50595f] flex justify-center flex-wrap m-10 gap-y-5 p-5 rounded-3xl">
            <span className="text-3xl font-bold font-serif bg-amber-200 dark:bg-[#2e3f4b] dark:text-[#d4d6e3] p-3 rounded-full">About Me</span>
            <br />
            <span className="font-serif text-lg dark:text-[#d4d6e3]">
                Front-end focused Full Stack Developer with 3+ years of experience building scalable web applications using React.js,
                Node.js, Redux, and TypeScript. Skilled in creating reusable UI components and REST APIs, improving onboarding and
                operational efficiency. Experienced working in agile teams, collaborating across functions, and delivering user-centric
                solutions.
            </span>
        </div>
    );
};

export default AboutMe;