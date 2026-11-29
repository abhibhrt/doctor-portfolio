"use client";

import {
    FaAward,
    FaGraduationCap,
    FaHeart,
    FaShieldAlt,
    FaStethoscope,
    FaUser,
    FaUserMd,
} from "react-icons/fa";

export const awards = [];

export const leadership = [];

export const certifications = [];

export const stats = [
    {
        number: "—",
        label: "Years in Practice",
        icon: <FaAward />,
        color: "text-yellow-500",
        url: "Experience",
    },
    {
        number: "—",
        label: "Verified Credentials",
        icon: <FaGraduationCap />,
        color: "text-blue-500",
        url: "Credentials",
    },
    {
        number: "—",
        label: "Practice Information",
        icon: <FaShieldAlt />,
        color: "text-green-500",
        url: "Practice",
    },
];

export const specialFeatures = [
    {
        title: "Personalized Consultations",
        description:
            "A sample overview of how a practice can describe its consultation approach. Replace this text with verified details before publishing.",
        icon: <FaUserMd />,
        url: "Consultations",
    },
    {
        title: "Preventive Care",
        description:
            "General health and preventive-care information can be added here after review by the practice owner.",
        icon: <FaHeart />,
        url: "Preventive_care",
    },
    {
        title: "Transparent Information",
        description:
            "Use this space for accurate information about services, credentials, and appointment availability.",
        icon: <FaShieldAlt />,
        url: "Practice_information",
    },
];

export const gallery = [];

export const services = [
    {
        title: "Primary Care",
        desc: "Routine health consultations and general medical guidance. Service availability should be confirmed by the practice.",
        icon: <FaStethoscope />,
        features: ["General consultations", "Health history review", "Care guidance"],
        color: "from-blue-400 to-blue-600",
        url: "Primary_care",
    },
    {
        title: "Preventive Health",
        desc: "Support for preventive health planning and routine wellness discussions.",
        icon: <FaHeart />,
        features: ["Wellness discussions", "Preventive planning", "Follow-up guidance"],
        color: "from-pink-400 to-pink-600",
        url: "Preventive_health",
    },
    {
        title: "Ongoing Care",
        desc: "A place to describe follow-up and ongoing care options once they have been confirmed.",
        icon: <FaUserMd />,
        features: ["Follow-up visits", "Care coordination", "Personalized plans"],
        color: "from-teal-400 to-teal-600",
        url: "Ongoing_care",
    },
];

export const qualifications = [
    {
        degree: "Verified Credentials",
        institution: "Add confirmed qualifications and institutions before publishing.",
        year: "—",
        icon: <FaGraduationCap />,
        url: "Credentials",
    },
];

export const expertise = [
    {
        icon: <FaStethoscope />,
        title: "Primary Care",
        url: "Primary_care",
        description:
            "General consultation information for a fictional sample physician profile.",
    },
    {
        icon: <FaHeart />,
        title: "Preventive Health",
        url: "Preventive_health",
        description:
            "Preventive-health content should be reviewed and customized by the practice owner.",
    },
    {
        icon: <FaUser />,
        title: "Patient-Centered Care",
        url: "Patient_centered_care",
        description:
            "Describe the practice's approach here using accurate, approved information.",
    },
];

export const testimonials = [];
