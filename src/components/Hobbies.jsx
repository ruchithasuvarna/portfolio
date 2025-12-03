const Hobbies = () => {
    return (
        <div className="bg-amber-100 dark:bg-[#50595f] m-10 p-5 rounded-3xl text-center">
            <span className="text-3xl font-bold font-serif bg-amber-200 p-2 rounded-full inline-block dark:bg-[#2e3f4b] dark:text-[#d4d6e3]">Hobbies</span>
            <p className="font-serif text-lg mt-3 dark:text-[#d4d6e3]">Outside of coding, I love engaging in activities that keep me creative and inspired:</p>
            <ul className="flex flex-col items-center mt-4 gap-3">
                <li className="px-4 py-1 bg-[#f7d284] dark:text-[#d4d6e3] dark:bg-[#385060] dark:hover:bg-[#2e3f4b] dark:hover:text-white shadow rounded-full sm:w-1/8 text-left font-serif hover:focus-visible hover:shadow-2xl hover:bg-amber-300">Reading Novels 📚</li>
                <li className="px-4 py-1 bg-[#f7d284] dark:text-[#d4d6e3] dark:bg-[#385060] dark:hover:bg-[#2e3f4b] dark:hover:text-white shadow rounded-full sm:w-1/8 text-left font-serif hover:focus-visible hover:shadow-2xl hover:bg-amber-300">Resin Art 🫗</li>
                <li className="px-4 py-1 bg-[#f7d284] dark:text-[#d4d6e3] dark:bg-[#385060] dark:hover:bg-[#2e3f4b] dark:hover:text-white shadow rounded-full sm:w-1/8 text-left font-serif hover:focus-visible hover:shadow-2xl hover:bg-amber-300">Music 🎵</li>
            </ul>
        </div>
    );
};

export default Hobbies;
