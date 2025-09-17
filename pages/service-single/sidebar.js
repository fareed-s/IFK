import React from 'react';
import Link from 'next/link'
import Services from '../../api/Services';


const ServiceSidebar = (props) => {

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <div className="service-sidebar">
            <div className="service-catagory">
                <ul>
                    {Services.slice(0, 5).map((serves, index) => (
                        <li key={index}>
                            <Link href={'/service-single/[slug]'} as={`/service-single/${serves.slug}`}  onClick={ClickHandler}>{serves.title} <i
                                className="flaticon-right-arrow-1"></i></Link>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="service-info " style={{backgroundColor: 'lightblue'}}>
                <div className="icon">
                    <i className="flaticon-phone-call"></i>
                </div>
                <h2>Looking for a logistics partner to help us deliver aid and support to those in need?</h2>
                <span>Call anytime</span>
                <div className="num">
                    <span>+92 49 2720190</span>
                </div>
            </div>
        </div>
    )
}

export default ServiceSidebar;

