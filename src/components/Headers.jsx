import { useEffect, useState } from "react";
import darkModeIcon from '../assets/darkMode.png';
import lightModeIcon from '../assets/lightMode.png';

const Headers = ({ }) => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    const setTheme = (val) => setIsDarkMode(val);

    return (
        <div className="flex justify-end pb-10">
            <img src={isDarkMode ? lightModeIcon : darkModeIcon} className='w-7.25 m-0.5 p-1 dark:w-7.5' onClick={() => setTheme(!isDarkMode)} />
        </div>
    );
};

export default Headers;