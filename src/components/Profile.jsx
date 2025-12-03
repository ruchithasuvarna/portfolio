import profileImage from '../assets/profileImage.png';

const Profile = ({ }) => {
    return (
        <div className="flex justify-center flex-wrap gap-x-50 pb-5">
            <div>
                <img src={profileImage} className='w-90 rounded-full' />
            </div>
            <div className='content-center dark:text-amber-50 text-blue-950'>
                <span className="font-bold text-3xl  font-serif">Ruchitha Suvarna</span>
                <br />
                <span className="text-2xl font-serif opacity-90">Full Stack Developer</span>
                <br />
                <span className='text-xl font-serif opacity-70'>React JS, Node JS</span>
                <br />
                <div className='mt-2.5'>
                    <a
                        href="/RUCHITHA_SUVARNA.pdf"
                        download="Ruchitha_Suvarna_Resume.pdf"
                        className='border-blue-950 border-2 rounded-3xl p-2 font-serif dark: bg-amber-50 text-blue-950 dark:border-amber-200 hover:bg-amber-300 shadow-lg dark:border-2 dark:text-[#d4d6e3] dark:bg-[#385060] dark:hover:bg-[#2e3f4b] dark:hover:text-white'
                    >
                        Download Resume
                    </a>
                </div>
            </div>
        </div>
    )
};

export default Profile;