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
        id: "bca",
        institution: "Zulal Bhilajirao Patil College, Dhule",
        degree: "Bachelor of Computer Application (BCA)",
        duration: "2022 - 2025",
        grade: "CGPA: 9.17",
        image: "/assets/education/college.png", // Placeholder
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
    {
        id: "10th",
        institution: "K.V.T.R. Madyamic Vidyalaya, Wadi BK",
        degree: "Secondary School (10th)",
        duration: "Completed 2020",
        grade: "Percentage: 90%",
        image: "/assets/education/school.png", // Placeholder
        description: "Foundation in General Sciences and Mathematics."
    }
];
