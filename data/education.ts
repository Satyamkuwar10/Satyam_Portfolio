export interface Education {
    id: string;
    institution: string;
    degree: string;
    duration: string;
    grade: string;
    image: string;
    description?: string;
}

export const educationData: Education[] = [
    {
        id: "mca",
        institution: "Godavari Institute of Management & Research, Jalgoan",
        degree: "Master of Computer Application (BCA)",
        duration: "2025 - 2027",
        grade: "CGPA: 8.7",
        image: "/assets/education/GIMR.webp", // Placeholder
        description: "Major focus on Computer Applications."
    },
    {
        id: "bca",
        institution: "Zulal Bhilajirao Patil College, Dhule",
        degree: "Bachelor of Computer Application (BCA)",
        duration: "2022 - 2025",
        grade: "CGPA: 9.17",
        image: "/assets/education/jaiHind.webp", // Placeholder
        description: "Major focus on Computer Applications."
    },
    {
        id: "12th",
        institution: "Dr. P.R. Ghogarey Jr. College, Shirpur",
        degree: "Higher Secondary (12th)",
        duration: "Completed 2022",
        grade: "Percentage: 83.17%",
        image: "/assets/education/college_12.png", // Placeholder
        description: "Major in Science (Physics, Chemistry, Mathematics)."
    },
];
