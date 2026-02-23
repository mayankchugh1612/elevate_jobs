/* ---- js/data.js ---- */
// Mock Data for the application to simulate a backend

const mockJobs = [
    {
        id: "job-1",
        title: "Frontend Developer",
        company: "Google",
        location: "Bangalore, India",
        type: "Full-time",
        experience: "0-2 Years",
        salary: "₹18-25 LPA",
        logo: "https://logo.clearbit.com/google.com",
        tags: ["React", "JavaScript", "CSS"],
        postedAt: "2 days ago",
        description: "We are looking for a passionate Frontend Developer to join our team and build amazing user experiences."
    },
    {
        id: "job-2",
        title: "Software Development Engineer - I",
        company: "Amazon",
        location: "Hyderabad, India",
        type: "Full-time",
        experience: "Fresher",
        salary: "₹15-22 LPA",
        logo: "https://logo.clearbit.com/amazon.com",
        tags: ["Java", "AWS", "Data Structures"],
        postedAt: "5 hours ago",
        description: "Join Amazon as an SDE-I. Work on highly scalable distributed systems."
    },
    {
        id: "job-3",
        title: "Data Analyst",
        company: "Microsoft",
        location: "Remote / Noida",
        type: "Internship",
        experience: "Students",
        salary: "₹80k/month stipend",
        logo: "https://logo.clearbit.com/microsoft.com",
        tags: ["SQL", "Python", "PowerBI"],
        postedAt: "1 day ago",
        description: "6-month internship program for pre-final year students to work on real-world data pipelines."
    },
    {
        id: "job-4",
        title: "Backend Engineer",
        company: "Uber",
        location: "Bangalore, India",
        type: "Full-time",
        experience: "1-3 Years",
        salary: "₹25-35 LPA",
        logo: "https://logo.clearbit.com/uber.com",
        tags: ["Golang", "Microservices", "Kafka"],
        postedAt: "3 days ago",
        description: "Build the next generation of routing algorithms at Uber."
    }
];

const mockCompanies = [
    {
        id: "comp-1",
        name: "TCS (Tata Consultancy Services)",
        logo: "https://logo.clearbit.com/tcs.com",
        industry: "IT Services",
        hiringProcess: {
            rounds: [
                { name: "Online Test (TCS NQT)", details: "Aptitude, Programming Logic, Coding (2 questions)" },
                { name: "Technical Interview", details: "Core subjects (OS, DBMS, CN), Projects, Basic Coding" },
                { name: "HR/MR Interview", details: "Behavioral questions, willing to relocate, etc." }
            ],
            eligibility: "B.Tech/BE (All branches) with minimum 60% throughout academics."
        }
    },
    {
        id: "comp-2",
        name: "Infosys",
        logo: "https://logo.clearbit.com/infosys.com",
        industry: "IT Services",
        hiringProcess: {
            rounds: [
                { name: "Online Assessment", details: "Logical Reasoning, Quantitative Aptitude, Verbal, Pseudocode" },
                { name: "Technical Interview", details: "Data Structures, OOPs concepts, Resume discussion" },
                { name: "HR Interview", details: "General background check, situational questions" }
            ],
            eligibility: "B.Tech/BE with minimum 65% aggregate."
        }
    }
];

const mockPreparation = {
    categories: [
        {
            id: "aptitude",
            title: "Quantitative Aptitude",
            icon: "ph-calculator",
            color: "blue",
            topics: ["Time and Work", "Percentages", "Speed & Distance", "Probability"]
        },
        {
            id: "dsa",
            title: "Data Structures & Algorithms",
            icon: "ph-code",
            color: "purple",
            topics: ["Arrays & Strings", "Linked Lists", "Trees & Graphs", "Dynamic Programming"]
        },
        {
            id: "technical",
            title: "Core Technical",
            icon: "ph-cpu",
            color: "green",
            topics: ["Operating Systems", "DBMS & SQL", "Computer Networks", "OOPs Concepts"]
        },
        {
            id: "hr",
            title: "HR Interview & Soft Skills",
            icon: "ph-users",
            color: "orange",
            topics: ["Tell me about yourself", "Strengths & Weaknesses", "Resume Building", "Mock Interviews"]
        }
    ]
};

// Exporting to global scope for app.js to use
window.MockData = {
    jobs: mockJobs,
    companies: mockCompanies,
    preparation: mockPreparation
};
