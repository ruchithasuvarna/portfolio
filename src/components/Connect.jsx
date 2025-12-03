import githubLogo from '../assets/github-logo.png';
import emailLogo from '../assets/mail.png';
import instagramLogo from '../assets/instagram.png';
import linkedinLogo from '../assets/linkedin.png';

const Connect = () => {
    return (
        <div className='flex p-3 justify-center flex-wrap gap-x-5'>
            <a
                href="mailto:ruchithasuvarna2000@gmail.com"
                target="_blank"
                className="w-8 h-7 rounded-full flex items-center justify-center bg-gray-200 dark:bg-white-900 hover:bg-gray-300 dark:hover:bg-gray-700 transition"
            >
                <img src={emailLogo} />
            </a>
            <a
                href="https://www.linkedin.com/in/ruchithasuvarna/"
                target="_blank"
                className="w-8 h-7 rounded-full flex items-center justify-center bg-gray-200 dark:bg-white-900 hover:bg-gray-300 dark:hover:bg-gray-700 transition"
            >
                <img src={linkedinLogo} />
            </a>
            <a
                href="https://github.com/ruchithasuvarna/"
                target="_blank"
                className="w-8 h-7 rounded-full flex items-center justify-center bg-gray-200 dark:bg-white-900 hover:bg-gray-300 dark:hover:bg-gray-700 transition"
            >
                <img src={githubLogo} />
            </a>
            <a
                href="https://www.instagram.com/ruchi_th_a_/"
                target="_blank"
                className="w-8 h-7 rounded-full flex items-center justify-center bg-gray-200 dark:bg-white-900 hover:bg-gray-300 dark:hover:bg-gray-700 transition"
            >
                <img src={instagramLogo} />
            </a>
        </div>
    );
};

export default Connect;