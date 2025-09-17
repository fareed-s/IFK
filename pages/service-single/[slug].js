import React, { Fragment } from "react";
import Navbar from "../../components/Navbar/Navbar";
import PageTitle from "../../components/pagetitle/PageTitle";
import Scrollbar from "../../components/scrollbar/scrollbar";
import Accordion from "../../components/Accordion/Accordion";
import { useRouter } from "next/router";
import Link from "next/link";
import Services from "../../api/Services";
import ServiceSidebar from "./sidebar";
import video from "/public/images/service-single/video.jpg";
import simg1 from "/public/images/image-gallery/1.jpg";
import simg2 from "/public/images/image-gallery/2.jpg";
import simg3 from "/public/images/image-gallery/3.jpg";
import simg4 from "/public/images/image-gallery/4.jpg";
import Footer from "../../components/footer/Footer";
import logo from "/public/images/logo-2.svg";
import VideoModal from "../../components/ModalVideo/VideoModal";
import Image from "next/image";

const ServiceSinglePage = (props) => {
  const router = useRouter();

  const serviceDetails = Services.find(
    (item) => item.slug === router.query.slug
  );

  return (
    <Fragment>
      <Navbar Logo={logo} hclass={"wpo-site-header"} />
      <PageTitle pageTitle={serviceDetails?.title} pagesub={"Service Single"} />
      <section className="service-single-page section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-12 order-lg-2">
              <div className="service-single-wrap">
                <div className="title-image">
                  <Image src={serviceDetails?.simage} alt="" />
                </div>
                <h2>{serviceDetails?.title}</h2>
                <p>
                  Every woman deserves safety, education, and opportunity. Yet,
                  millions face challenges that prevent them from living with
                  dignity. Our mission is to provide essential support,
                  empowering women to rise above these barriers and lead
                  fulfilling lives.
                </p>

                <h3>Join us in making a difference</h3>
                <p>
                  With your help, we can reach communities that need us most.
                  From delivering essential aid to creating awareness, every
                  effort counts in protecting and uplifting women everywhere.
                  Together, we can build a world where every woman thrives.
                </p>
                <div className="video-wrap">
                  <div className="video-img">
                    <Image src={video} alt="" />
                    <div className="video-holder">
                      <VideoModal />
                    </div>
                  </div>
                  <div className="video-content">
                    <h2>Why Women Empowerment Matters?</h2>
                    <p>
                      Every woman deserves the opportunity to live with dignity,
                      access education, and achieve her full potential.
                      Empowering women strengthens communities and creates
                      lasting positive change.
                    </p>
                    <ul>
                      <li>
                        Programs that support education and skill development
                      </li>
                      <li>Awareness campaigns on women’s rights</li>
                      <li>Providing resources and aid to vulnerable women</li>
                    </ul>
                  </div>
                </div>
                <p>
                  There are many challenges women face every day, and our
                  mission is to provide the support they need to overcome them.
                  But most importantly, we dedicate our time and resources to
                  empower women in communities that need it the most. Every
                  effort counts in giving women the opportunity to learn, grow,
                  and thrive. Our programs focus on education, safety, and equal
                  opportunities, helping women lead dignified and fulfilling
                  lives.
                </p>

                <h3 className="quate">
                 “Empowered women empower the world.” <br />

“Every woman’s voice matters—let it be heard.” <br />   

“Equality for women is progress for all.”


                </h3>

                <div className="image-gallery">
                  <h2>Who We Support :</h2>
                  <ul>
                    <li>
                      <Image src={simg1} alt="" />
                    </li>
                    <li>
                      <Image src={simg2} alt="" />
                    </li>
                    <li>
                      <Image src={simg3} alt="" />
                    </li>
                    <li>
                      <Image src={simg4} alt="" />
                    </li>
                  </ul>
                </div>
                <Accordion />
              </div>
            </div>
            <div className="col-lg-4 col-12 order-lg-1">
              <ServiceSidebar />
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <Scrollbar />
    </Fragment>
  );
};
export default ServiceSinglePage;
