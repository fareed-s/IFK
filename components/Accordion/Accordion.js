import React, { useState } from 'react';

const Accordion = () => {
    const [activeIndex, setActiveIndex] = useState(null);  

    const toggleAccordion = (index) => {
        setActiveIndex(index === activeIndex ? null : index);
    };

const accordionItems = [
    {
        question: "Who can benefit from this program?",
        answer: "Our programs are designed to support women of all ages who seek education, skill development, or access to resources to improve their lives and communities."
    },
    {
        question: "How can I get involved?",
        answer: "You can volunteer, donate, or participate in our initiatives. Every contribution helps empower women and create lasting positive change in their communities."
    },
    {
        question: "What resources are provided?",
        answer: "We provide educational workshops, skill-building sessions, awareness campaigns on women’s rights, and essential support for vulnerable women to help them lead dignified lives."
    },
];


    return (
        <div className="accordion">
            {accordionItems.map((item, index) => (
                <div key={index} className={`accordion-item ${index === activeIndex ? 'active' : ''}`}>
                    <button className="accordion-header" onClick={() => toggleAccordion(index)}>
                        {item.question}
                    </button>
                    <div className="accordion-content" style={{ display: index === activeIndex ? 'block' : 'none' }}>
                        <p>{item.answer}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Accordion;
