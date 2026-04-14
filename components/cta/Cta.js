import React from "react";
import Link from "next/link";

const CTA = () => {
    return (
        <section className="section mt-50">
            <div className="container">
                <div className="box-newsletter">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-12">
                            <div className="box-image-newsletter">
                                <img
                                    className="img-main"
                                    src="/assets/imgs/template/newsletter_img.png"
                                    alt="iori"
                                />
                                <div className="shape-2 image-1">
                                    <img
                                        src="/assets/imgs/template/newsletter_finger.png"
                                        alt="iori"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6 col-md-12 ps-5">
                            <h3 className="color-brand-1 mb-15 mt-5">
                                Get a Free NGO Digital Audit & Increase Your Donations
                            </h3>
                            <p className="font-lg color-grey-500">
                                Discover how your NGO can improve its website, fundraising strategy, and donor systems with a FREE digital audit.
                            </p>
                            <div className="box-button mt-20">
                                <Link className="btn btn-default mb-15 pl-10 font-sm-bold hover-up btn-two-rounded" href="#">
                                    Get Free NGO Audit
                                    <svg className="w-6 h-6 icon-16 ml-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </Link>
                                <Link className="btn btn-default mb-15 pl-10 font-sm-bold hover-up btn-two-rounded" href="#">
                                    Schedule Consultation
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
    );
};

export default CTA;