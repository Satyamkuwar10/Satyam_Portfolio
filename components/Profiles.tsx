"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface Profile {
    name: string;
    url: string;
    icon: string;
    color: string;
}

const profiles: Profile[] = [
    {
        name: "LeetCode",
        url: "https://leetcode.com/u/Satyamkuwar10/",
        icon: "https://cdn.simpleicons.org/leetcode/white",
        color: "hover:border-yellow-500 focus-visible:border-yellow-500"
    },
    {
        name: "HackerRank",
        url: "https://www.hackerrank.com/profile/kuwarsatyam84",
        icon: "https://cdn.simpleicons.org/hackerrank/white",
        color: "hover:border-green-500 focus-visible:border-green-500"
    },
    {
        name: "GitHub",
        url: "https://github.com/Satyamkuwar10",
        icon: "https://cdn.simpleicons.org/github/white",
        color: "hover:border-gray-400 focus-visible:border-gray-400"
    }
];

const Profiles = () => {
    return (
        <section
            id="profiles"
            className="py-14 sm:py-20 lg:py-24 bg-background text-white overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-10 sm:mb-14 text-center"
                >
                    <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 tracking-tight">
                        Coding Profiles
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg text-secondary max-w-2xl mx-auto px-2">
                        Connect with me on various coding platforms where I actively solve problems and participate in contests.
                    </p>
                </motion.div>

                <div className="flex flex-wrap items-stretch justify-center gap-4 sm:gap-6 max-w-4xl mx-auto">
                    {profiles.map((profile, index) => (
                        <motion.a
                            key={profile.name}
                            href={profile.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ y: -5 }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`glass-card w-full sm:w-[calc(50%-0.75rem)] md:w-64 lg:w-72 p-5 sm:p-6 rounded-xl flex items-center gap-4 border border-white/10 transition-all duration-300 group outline-none ${profile.color}`}
                        >
                            <div className="w-9 h-9 sm:w-10 sm:h-10 relative flex-shrink-0">
                                <img
                                    src={profile.icon}
                                    alt={profile.name}
                                    className="w-full h-full object-contain opacity-85 group-hover:opacity-100 transition-opacity"
                                />
                            </div>
                            <div className="min-w-0 flex-grow">
                                <h3 className="font-bold text-base sm:text-lg truncate group-hover:text-white transition-colors">
                                    {profile.name}
                                </h3>
                                <span className="text-xs sm:text-sm text-secondary flex items-center gap-1 group-hover:text-accent transition-colors">
                                    View Profile <ExternalLink size={12} className="flex-shrink-0" />
                                </span>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Profiles;