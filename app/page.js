'use client';

import Link from "next/link";
import React, { useState } from "react";
import Accordion from "../components/elements/Accordion";
import Layout from "../components/layout/Layout";
import CTA from "../components/cta/Cta";
import Testimonial from "../components/slider/Testimonial";

const HomePage1 = () => {
    const [isOpen, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(1);

    const handleOnClick = (index) => {
        setActiveIndex(index); // remove the curly braces
    };
    return (
        <>
            <Layout>
                <section className="section banner-6">
                    <div className="container">
                        <div className="row align-items-end">
                            <div className="col-xl-5 d-none d-xl-block">
                                <div className="box-banner-6">
                                    <div className="img-testimonials-1 shape-1">
                                        <img src="assets/imgs/page/homepage6/testimonial.png" alt="iori" />
                                    </div>
                                    <div className="img-testimonials-2 shape-2">
                                        <img src="assets/imgs/page/homepage6/testimonial2.png" alt="iori" />
                                    </div>
                                    <img className="img-main" src="assets/imgs/page/home/muniwar-home-banner.png" alt="Muniwar Banner" />
                                </div>
                            </div>
                            <div className="col-xl-7">
                                <div className="box-banner-right-home6">
                                    <span className="title-line line-48">Performance. Data. Growth.</span>
                                    <h1 className="color-brand-1 mb-20 mt-5">NGO Website Development & Digital Solutions to Increase Donations and Impact</h1>
                                    <div className="row">
                                        <div className="col-lg-10">
                                            <p className="font-xl color-grey-500 mb-20">We help NGOs, Trusts, and Social Organisations build high-performing websites, donor management systems, and digital fundraising strategies to grow sustainably.</p>
                                        </div>
                                    </div>
                                    <div className="box-button mt-20">
                                        <Link className="btn btn-default mb-15 pl-10 font-sm-bold hover-up btn-two-rounded" href="#">
                                            Get Free NGO Audit
                                            <svg className="w-6 h-6 icon-16 ml-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                        </Link>
                                       <Link className="btn btn-default mb-15 pl-10 font-sm-bold hover-up btn-two-rounded" href="#">
                                            Book Strategy Consultation
                                            <svg className="w-6 h-6 icon-16 ml-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="section mt-100">
                    <div className="container">
                        <div className="row mt-50">
                            <div className="col-xl-6 col-lg-12 mb-40">
                                <h2 className="color-brand-1 mt-10 mb-15">Digital Growth Solutions for NGOs, Trusts & Social Organisations</h2>
                                <p className="font-md color-grey-500">Muniwar is a specialized NGO technology partner providing end-to-end digital solutions for NGOs, Trusts, Societies, and Section 8 Companies.</p>
                                <p className="font-md color-grey-500">From NGO website development and donor management systems to digital marketing and fundraising strategies — we help social organisations increase donations, improve operations, and scale their impact.</p>
                                <div className="mt-30 text-start">
                                    <Link className="btn btn-brand-1 hover-up" href="#">
                                        Learn more
                                    </Link>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-12">
                                <div className="box-video-business">
                                    <div className="item-video">
                                        <img className="bd-rd4" src="assets/imgs/page/homepage3/img1.png" alt="iori" />
                                    </div>
                                    <div className="box-image-right">
                                        <img className="bd-rd4 mb-20" src="assets/imgs/page/homepage3/img2.png" alt="iori" />
                                        <img className="bd-rd4" src="assets/imgs/page/homepage3/img3.png" alt="iori" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="section mt-50 bg-grey-80 bg-plan pt-110 pb-110">
                    <div className="container">
                        <div className="row align-items-end">
                            <div className="col-lg-8 col-md-8">
                                <h2 className="color-brand-1 mb-20">Our Core NGO Digital Services</h2>
                            </div>
                            <div className="col-lg-4 col-md-4 text-md-end text-start">
                                <a className="btn btn-default font-sm-bold pl-0">
                                    Learn More
                                    <svg className="w-6 h-6 icon-16 ml-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                        <div className="row mt-50">
                            <div className="col-lg-4 col-md-6 col-sm-6">
                                <div className="service-card-offer hover-up">
                                    <div className="card-image">
                                        <img src="assets/imgs/page/homepage1/cross.png" alt="iori" />
                                    </div>
                                    <div className="card-info">
                                        <h3 className="color-brand-1 mb-15">Professional NGO Website Development Company</h3>
                                        <p className="font-md color-grey-500 mb-15">We design and develop fast, secure, and SEO-optimized NGO websites that build trust and drive donations. Our websites are fully responsive, donation-ready, and compliant with Indian regulations including FCRA requirements.</p>
                                        <div className="box-button-offer">
                                            <a className="btn btn-default font-sm-bold pl-0 color-brand-1">
                                                Read more
                                                <svg className="w-6 h-6 icon-16 ml-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                </svg>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-6">
                                <div className="service-card-offer hover-up">
                                    <div className="card-image">
                                        <img src="assets/imgs/page/homepage1/cross.png" alt="iori" />
                                    </div>
                                    <div className="card-info">
                                        <h3 className="color-brand-1 mb-15">Donor Management System & NGO CRM Software</h3>
                                        <p className="font-md color-grey-500 mb-15">Manage donors, track contributions, and automate communication with our custom NGO CRM software. Replace manual processes with smart systems designed for efficiency and transparency.</p>
                                        <div className="box-button-offer">
                                            <a className="btn btn-default font-sm-bold pl-0 color-brand-1">
                                                Read more
                                                <svg className="w-6 h-6 icon-16 ml-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                </svg>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-6">
                                <div className="service-card-offer hover-up">
                                    <div className="card-image">
                                        <img src="assets/imgs/page/homepage1/cross.png" alt="iori" />
                                    </div>
                                    <div className="card-info">
                                        <h3 className="color-brand-1 mb-15">Mobile App Development for NGOs & Charities</h3>
                                        <p className="font-md color-grey-500 mb-15">Engage donors and volunteers through scalable NGO mobile applications. From donation apps to community platforms, we build solutions that improve engagement and accessibility.</p>
                                        <div className="box-button-offer">
                                            <a className="btn btn-default font-sm-bold pl-0 color-brand-1">
                                                Read more
                                                <svg className="w-6 h-6 icon-16 ml-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                </svg>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="section mt-100">
                    <div className="container">
                        <div className="row mt-50 align-items-center">
                            <div className="col-lg-6 mb-30">
                                <div className="title-line mb-10">Why Choose Us</div>
                                <h2 className="color-brand-1 mb-20">Why Most NGOs Struggle with Digital Growth</h2>
                                 <p className="font-xl color-grey-500">Many NGOs face challenges in scaling their impact due to lack of proper digital systems:</p>
                            </div>
                            <div className="col-lg-6">
                                <div className="card-offer card-we-do hover-up">
                                    <div className="card-image">
                                        <img src="assets/imgs/page/homepage2/we-do3.png" alt="iori" />
                                    </div>
                                    <div className="card-info">
                                        <h4 className="color-brand-1 mb-10">
                                            <a className="color-brand-1" href="What makes us different from others? We give holistic solutions with strategy, design & technology.">
                                                Poor Website Conversion
                                            </a>
                                        </h4>
                                        <p className="font-md color-grey-500 mb-5">Poorly designed websites that fail to convert visitors into donors</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="card-offer card-we-do hover-up">
                                    <div className="card-image">
                                        <img src="assets/imgs/page/homepage2/we-do.png" alt="iori" />
                                    </div>
                                    <div className="card-info">
                                        <h4 className="color-brand-1 mb-10">
                                            <a className="color-brand-1" href="No lag time, no lost effort when priorities change, no email black hole. As team collaboration improves">
                                                No Donor CRM
                                            </a>
                                        </h4>
                                        <p className="font-md color-grey-500 mb-5">No structured donor management system or CRM </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="card-offer card-we-do hover-up">
                                    <div className="card-image">
                                        <img src="assets/imgs/page/homepage2/we-do4.png" alt="iori" />
                                    </div>
                                    <div className="card-info">
                                        <h4 className="color-brand-1 mb-10">
                                            <a className="color-brand-1" href="Share updates instantly within our project management software, and get the entire team collaborating">
                                                Low Online Visibility
                                            </a>
                                        </h4>
                                        <p className="font-md color-grey-500 mb-5">Limited online visibility and SEO presence</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="card-offer card-we-do hover-up">
                                    <div className="card-image">
                                        <img src="assets/imgs/page/homepage2/we-do2.png" alt="iori" />
                                    </div>
                                    <div className="card-info">
                                        <h4 className="color-brand-1 mb-10">
                                            <a className="color-brand-1" href="Seamless importing and round-tripping of Microsoft Project plans, Excel files & CSV files.">
                                                Weak Fundraising Strategy
                                            </a>
                                        </h4>
                                        <p className="font-md color-grey-500 mb-5">Ineffective digital fundraising strategies </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="card-offer card-we-do hover-up">
                                    <div className="card-image">
                                        <img src="assets/imgs/page/homepage2/we-do5.png" alt="iori" />
                                    </div>
                                    <div className="card-info">
                                        <h4 className="color-brand-1 mb-10">
                                            <a className="color-brand-1" href="What makes us different from others? We give holistic solutions with strategy, design & technology.">
                                                No Automation
                                            </a>
                                        </h4>
                                        <p className="font-md color-grey-500 mb-5">Lack of automation in operations</p>                                       
                                    </div>
                                </div>
                            </div>
                            <p className="font-xl color-grey-500 text-center">We solve these problems with tailored digital solutions for NGOs.</p>
                        </div>
                    </div>
                </section>
                 <section className="section counter-sec">
                   <div className="container mt-80">
                    <div className="row">
                        <div className="col-xl-12 mb-30">
                            <div className="card-radius-32 bg-grey-60">
                                <div className="row">
                                    <div className="col-lg-6">
                                        <div className="box-cover-pd">
                                            <div className="box-image-rd-30">
                                                <img className="w-100" src="assets/imgs/page/homepage12/business.png" alt="iori" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6">
                                        <div className="box-cover-pd-2">
                                            <h2 className="color-brand-1 mb-30">
                                               Our Digital Transformation Process for NGOs
                                            </h2>
                                            <div className="item-number hover-up">
                                                <div className="num-ele">1</div>
                                                <div className="info-num">
                                                    <h3 className="color-brand-1">NGO Digital Audit</h3>
                                                    <p className="font-md color-grey-500">We analyze your website, fundraising channels, and digital presence.</p>
                                                </div>
                                            </div>
                                            <div className="item-number hover-up">
                                                <div className="num-ele">2</div>
                                                <div className="info-num">
                                                    <h3 className="color-brand-1">Strategy & Planning</h3>
                                                    <p className="font-md color-grey-500">We create a customized roadmap for growth and fundraising.</p>
                                                </div>
                                            </div>
                                            <div className="item-number hover-up">
                                                <div className="num-ele">3</div>
                                                <div className="info-num">
                                                    <h3 className="color-brand-1">Development & Implementation</h3>
                                                    <p className="font-md color-grey-500">We build websites, CRM systems, apps, and platforms.</p>
                                                </div>
                                            </div>
                                            <div className="item-number hover-up">
                                                <div className="num-ele">4</div>
                                                <div className="info-num">
                                                    <h3 className="color-brand-1">Growth & Optimization</h3>
                                                    <p className="font-md color-grey-500">We continuously improve performance and increase donations.</p>
                                                </div>
                                                </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                </section>
                <section className="section">
                    <div className="container">
                        <div className="row mt-50 align-items-center">
                            <div className="col-lg-6">
                                <div className="box-images-project">
                                    <div className="box-images">
                                        {" "}
                                        <img className="img-main-2" src="assets/imgs/page/homepage2/img2.png" alt="iori" />
                                        <div className="shape-1 image-4">
                                            {" "}
                                            <img src="assets/imgs/page/homepage2/certify.png" alt="iori" />
                                        </div>
                                        <div className="shape-2 image-5">
                                            {" "}
                                            <img src="assets/imgs/page/homepage2/fly.png" alt="iori" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="title-line mb-10">Trust</div>
                                <h2 className="color-brand-1 mb-15">Trusted Digital Partner for NGOs</h2>
                               <p className="font-md color-grey-500">We understand the unique challenges of NGOs, including compliance, fundraising, and donor management. Our solutions are designed specifically for the social sector — helping organisations grow sustainably and transparently.</p>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="section mt-50">
                    <div className="container">
                        <div className="row align-items-end">
                            <div className="col-lg-8 col-md-8">
                                <h2 className="color-brand-1 mb-20">From our blog </h2>
                                <p className="font-lg color-gray-500">
                                    Aenean velit nisl, aliquam eget diam eu, rhoncus tristique dolor.
                                    <br className="d-none d-lg-block" />
                                    Aenean vulputate sodales urna ut vestibulum
                                </p>
                            </div>
                            <div className="col-lg-4 col-md-4 text-md-end text-start">
                                <a className="btn btn-default font-sm-bold pl-0">
                                    View All
                                    <svg className="w-6 h-6 icon-16 ml-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                        <div className="row mt-55">
                            <div className="col-xl-4 col-lg-6 col-md-6">
                                <div className="card-blog-grid card-blog-grid-2 hover-up">
                                    <div className="card-image">
                                        <Link href="blog-detail">
                                            <img src="assets/imgs/page/blog/blog-1.jpg" alt="iori" />
                                        </Link>
                                    </div>
                                    <div className="card-info">
                                        <Link href="blog-detail">
                                            <h6 className="color-brand-1">Facebook Marketing Tips for Promoting Eye Care Clinic & Centers</h6>
                                        </Link>
                                        <p className="font-md color-grey-500 mt-20">Involving patients and your community on social media plays an important branding role. Everyone is on Facebook...</p>
                                        <div className="mt-20 d-flex align-items-center border-top pt-20">
                                            <Link className="btn btn-border-brand-1 mr-15" href="blog">
                                                Technology
                                            </Link>
                                            <span className="date-post font-xs color-grey-300 mr-15">
                                                <svg className="w-6 h-6 icon-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                                29 May 2026
                                            </span>
                                            <span className="time-read font-xs color-grey-300">
                                                <svg className="w-6 h-6 icon-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                3 mins read
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-6 col-md-6">
                                <div className="card-blog-grid card-blog-grid-2 hover-up">
                                    <div className="card-image">
                                        <Link href="blog-detail">
                                            <img src="assets/imgs/page/blog/blog-2.jpg" alt="iori" />
                                        </Link>
                                    </div>
                                    <div className="card-info">
                                        <Link href="blog-detail">
                                            <h6 className="color-brand-1">Top 4 Tips for Local SEO to Grow Your Interior Designer Business</h6>
                                        </Link>
                                        <p className="font-md color-grey-500 mt-20">The business of interior designing has been quite competitive and many competitors are emerging every day.</p>
                                        <div className="mt-20 d-flex align-items-center border-top pt-20">
                                            <Link className="btn btn-border-brand-1 mr-15" href="blog">
                                                Marketting
                                            </Link>
                                            <span className="date-post font-xs color-grey-300 mr-15">
                                                <svg className="w-6 h-6 icon-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                                29 May 2026
                                            </span>
                                            <span className="time-read font-xs color-grey-300">
                                                <svg className="w-6 h-6 icon-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                3 mins read
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-4 col-lg-6 col-md-6">
                                <div className="card-blog-grid card-blog-grid-2 hover-up">
                                    <div className="card-image">
                                        <Link href="blog-detail">
                                            <img src="assets/imgs/page/blog/blog-3.jpg" alt="iori" />
                                        </Link>
                                    </div>
                                    <div className="card-info">
                                        <Link href="blog-detail">
                                            <h6 className="color-brand-1">Top 5 Step to Step Guide to Local SEO for Chartered Accountant</h6>
                                        </Link>
                                        <p className="font-md color-grey-500 mt-20">What do they do when a potential client needs to find an accounting firm in your area? Chances are, they turn to Google.</p>
                                        <div className="mt-20 d-flex align-items-center border-top pt-20">
                                            <Link className="btn btn-border-brand-1 mr-15" href="blog">
                                                Media
                                            </Link>
                                            <span className="date-post font-xs color-grey-300 mr-15">
                                                <svg className="w-6 h-6 icon-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                                29 May 2026
                                            </span>
                                            <span className="time-read font-xs color-grey-300">
                                                <svg className="w-6 h-6 icon-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                3 mins read
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                 <CTA></CTA>
            </Layout>
        </>
    );
};

export default HomePage1;
