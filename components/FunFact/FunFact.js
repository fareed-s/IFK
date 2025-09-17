import React from "react";
import CountUp from "react-countup";
import Image from "next/image";
import slider1 from "../../public/images/slider/slide-1.jpg";
import slider2 from "../../public/images/homapage/trans1.jpg";

const FunFact = () => {
  return (
    <section className="funfact-section section-padding">
      <div className="container">
        <div className="row align-items-center">
          {/* First Section: Flood Relief and Image Slider */}
          <div className="col-12">
            <div className="row">
              {/* Paragraph */}
              <div className="col-12 col-sm-6 col-lg-6">
                <div className="content">
                  <h3>
                    Flood relief by <span>Ittehad foundation</span>
                  </h3>
                  <p className="text-justify text-md-start text-lg-center fontp">
                    We are working in Kasur since 2001. We have a twenty-five
                    year volunteer and human services record. It's flood
                    emergency time in Punjab and Kasur is badly affected; people
                    lost everything. Ittehad foundation is working hand in hand
                    with UNO-CRC projects. Especially in education and literary
                    programs. We design camp school ideas for flood-affected 45
                    villages of Kasur.
                  </p>
                </div>
              </div>

              {/* Image Slider */}
              <div className="col-12 col-sm-6 col-lg-6">
                <div
                  className="image-slider"
                  style={{
                    width: "100%",
                    height: "auto", // Maintain auto height based on content
                    overflow: "hidden",
                    margin: "0 auto",
                    marginTop: "20px", // Adjust margin for better spacing
                  }}
                >
                  <style jsx>{`
                    .slider-wrapper {
                      display: flex;
                      transition: transform 1s ease;
                      width: 200%; /* Adjusted for two images at a time */
                    }
                    .slider-image {
                      min-width: 50%; /* Display two images at a time */
                      height: 500px;
                      object-fit: cover;
                    }
                    .slider-controls {
                      display: flex;
                      justify-content: center;
                      margin-top: 10px;
                      gap: 10px;
                    }
                    .slider-dot {
                      width: 12px;
                      height: 12px;
                      border-radius: 50%;
                      background: #ccc;
                      border: none;
                      cursor: pointer;
                      transition: background 0.2s;
                    }
                    .slider-dot.active {
                      background: #333;
                    }

                    /* Responsive styles */
                    @media (max-width: 768px) {
                      .slider-image {
                        height: 300px; /* Adjust height on smaller screens */
                      }
                    }
                  `}</style>

                  {(() => {
                    const images = [slider1, slider2, "/images/slider2.jpg"];
                    const [current, setCurrent] = React.useState(0);

                    React.useEffect(() => {
                      const interval = setInterval(() => {
                        setCurrent((prev) => (prev + 1) % images.length);
                      }, 3000);
                      return () => clearInterval(interval);
                    }, []);

                    return (
                      <>
                        <div
                          className="slider-wrapper"
                          style={{
                            transform: `translateX(-${current * 50}%)`, // Adjusted for 50% width of the images
                          }}
                        >
                          {images.map((src, idx) => (
                            <Image
                              key={idx}
                              src={src}
                              alt={`Slider ${idx + 1}`}
                              width={600}
                              height={500}
                              className="slider-image"
                            />
                          ))}
                        </div>
                        <div className="slider-controls">
                          {images.map((_, idx) => (
                            <button
                              key={idx}
                              className={`slider-dot${
                                current === idx ? " active" : ""
                              }`}
                              onClick={() => setCurrent(idx)}
                              aria-label={`Go to slide ${idx + 1}`}
                            />
                          ))}
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
          <div className="col-12">
            <div className="row">
              {/* Paragraph */}

              {/* Image Slider */}
              <div className="col-12 col-sm-6 col-lg-6">
                <div
                  className="image-slider"
                  style={{
                    width: "100%",
                    height: "auto", // Maintain auto height based on content
                    overflow: "hidden",
                    margin: "0 auto",
                    marginTop: "20px", // Adjust margin for better spacing
                  }}
                >
                  <style jsx>{`
                    .slider-wrapper {
                      display: flex;
                      transition: transform 2s ease;
                      width: 200%; /* Adjusted for two images at a time */
                    }
                    .slider-image {
                      min-width: 50%; /* Display two images at a time */
                      height: 500px;
                      object-fit: cover;
                    }
                    .slider-controls {
                      display: flex;
                      justify-content: center;
                      margin-top: 10px;
                      gap: 10px;
                    }
                    .slider-dot {
                      width: 12px;
                      height: 12px;
                      border-radius: 50%;
                      background: #ccc;
                      border: none;
                      cursor: pointer;
                      transition: background 0.2s;
                    }
                    .slider-dot.active {
                      background: #333;
                    }

                    /* Responsive styles */
                    @media (max-width: 768px) {
                      .slider-image {
                        height: 300px; /* Adjust height on smaller screens */
                      }
                    }
                  `}</style>

                  {(() => {
                    const images = [slider1, slider2, "/images/slider2.jpg"];
                    const [current, setCurrent] = React.useState(0);

                    React.useEffect(() => {
                      const interval = setInterval(() => {
                        setCurrent((prev) => (prev + 1) % images.length);
                      }, 3000);
                      return () => clearInterval(interval);
                    }, []);

                    return (
                      <>
                        <div
                          className="slider-wrapper"
                          style={{
                            transform: `translateX(-${current * 50}%)`, // Adjusted for 50% width of the images
                          }}
                        >
                          {images.map((src, idx) => (
                            <Image
                              key={idx}
                              src={src}
                              alt={`Slider ${idx + 1}`}
                              width={600}
                              height={500}
                              className="slider-image"
                            />
                          ))}
                        </div>
                        <div className="slider-controls">
                          {images.map((_, idx) => (
                            <button
                              key={idx}
                              className={`slider-dot${
                                current === idx ? " active" : ""
                              }`}
                              onClick={() => setCurrent(idx)}
                              aria-label={`Go to slide ${idx + 1}`}
                            />
                          ))}
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
              <div className="col-12 col-sm-6 col-lg-6">
                <div className="content">
                  <h3>
                    Ittehad foundation <span>theater</span> group
                  </h3>
                  <p>
                    Sometimes in social mobilization some issues are not
                    discussable. It's our moral duty to discuss those issues for
                    the sake of awareness, education and understanding. Theater
                    has this power to deliver and provoke people to think about
                    it. Like gender training, sex education, rape management,
                    psychology training, intellectual development and
                    preservation of our cultural and traditional values.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Second Section: Child Protection and Image Slider */}
          <div className="col-12">
            <div className="row">
              {/* Paragraph */}
              <div className="col-12 col-sm-6 col-lg-6">
                <div className="content">
                  <h3>
                    Dis<span>abilities</span>
                  </h3>
                  <p>
                    We are working in Kasur since 2001. We have a twenty-five
                    year volunteer and human services record. It's flood
                    emergency time in Punjab and Kasur is badly affected; people
                    lost everything. Ittehad foundation is working hand in hand
                    with UNO-CRC projects. Especially in education and literary
                    programs. We design camp school ideas for flood-affected 45
                    villages of Kasur.
                  </p>
                </div>
              </div>

              {/* Image Slider */}
              <div className="col-12 col-sm-6 col-lg-6">
                <div
                  className="image-slider"
                  style={{
                    width: "100%",
                    height: "auto", // Maintain auto height based on content
                    overflow: "hidden",
                    margin: "0 auto",
                    marginTop: "20px", // Adjust margin for better spacing
                  }}
                >
                  <style jsx>{`
                    .slider-wrapper {
                      display: flex;
                      transition: transform 1s ease;
                      width: 200%; /* Adjusted for two images at a time */
                    }
                    .slider-image {
                      min-width: 50%; /* Display two images at a time */
                      height: 500px;
                      object-fit: cover;
                    }
                    .slider-controls {
                      display: flex;
                      justify-content: center;
                      margin-top: 10px;
                      gap: 10px;
                    }
                    .slider-dot {
                      width: 12px;
                      height: 12px;
                      border-radius: 50%;
                      background: #ccc;
                      border: none;
                      cursor: pointer;
                      transition: background 0.2s;
                    }
                    .slider-dot.active {
                      background: #333;
                    }

                    /* Responsive styles */
                    @media (max-width: 768px) {
                      .slider-image {
                        height: 300px; /* Adjust height on smaller screens */
                      }
                    }
                  `}</style>

                  {(() => {
                    const images = [slider1, slider2, "/images/slider2.jpg"];
                    const [current, setCurrent] = React.useState(0);

                    React.useEffect(() => {
                      const interval = setInterval(() => {
                        setCurrent((prev) => (prev + 1) % images.length);
                      }, 3000);
                      return () => clearInterval(interval);
                    }, []);

                    return (
                      <>
                        <div
                          className="slider-wrapper"
                          style={{
                            transform: `translateX(-${current * 50}%)`, // Adjusted for 50% width of the images
                          }}
                        >
                          {images.map((src, idx) => (
                            <Image
                              key={idx}
                              src={src}
                              alt={`Slider ${idx + 1}`}
                              width={600}
                              height={500}
                              className="slider-image"
                            />
                          ))}
                        </div>
                        <div className="slider-controls">
                          {images.map((_, idx) => (
                            <button
                              key={idx}
                              className={`slider-dot${
                                current === idx ? " active" : ""
                              }`}
                              onClick={() => setCurrent(idx)}
                              aria-label={`Go to slide ${idx + 1}`}
                            />
                          ))}
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
          <div className="col-12">
            <div className="row">
              {/* Image Slider */}
              <div className="col-12 col-sm-6 col-lg-6">
                <div
                  className="image-slider"
                  style={{
                    width: "100%",
                    height: "auto", // Maintain auto height based on content
                    overflow: "hidden",
                    margin: "0 auto",
                    marginTop: "20px", // Adjust margin for better spacing
                  }}
                >
                  <style jsx>{`
                    .slider-wrapper {
                      display: flex;
                      transition: transform 2s ease;
                      width: 200%; /* Adjusted for two images at a time */
                    }
                    .slider-image {
                      min-width: 50%; /* Display two images at a time */
                      height: 500px;
                      object-fit: cover;
                    }
                    .slider-controls {
                      display: flex;
                      justify-content: center;
                      margin-top: 10px;
                      gap: 10px;
                    }
                    .slider-dot {
                      width: 12px;
                      height: 12px;
                      border-radius: 50%;
                      background: #ccc;
                      border: none;
                      cursor: pointer;
                      transition: background 0.2s;
                    }
                    .slider-dot.active {
                      background: #333;
                    }

                    /* Responsive styles */
                    @media (max-width: 768px) {
                      .slider-image {
                        height: 300px; /* Adjust height on smaller screens */
                      }
                    }
                  `}</style>

                  {(() => {
                    const images = [slider1, slider2, "/images/slider2.jpg"];
                    const [current, setCurrent] = React.useState(0);

                    React.useEffect(() => {
                      const interval = setInterval(() => {
                        setCurrent((prev) => (prev + 1) % images.length);
                      }, 3000);
                      return () => clearInterval(interval);
                    }, []);

                    return (
                      <>
                        <div
                          className="slider-wrapper"
                          style={{
                            transform: `translateX(-${current * 50}%)`, // Adjusted for 50% width of the images
                          }}
                        >
                          {images.map((src, idx) => (
                            <Image
                              key={idx}
                              src={src}
                              alt={`Slider ${idx + 1}`}
                              width={600}
                              height={500}
                              className="slider-image"
                            />
                          ))}
                        </div>
                        <div className="slider-controls">
                          {images.map((_, idx) => (
                            <button
                              key={idx}
                              className={`slider-dot${
                                current === idx ? " active" : ""
                              }`}
                              onClick={() => setCurrent(idx)}
                              aria-label={`Go to slide ${idx + 1}`}
                            />
                          ))}
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>

              {/* Paragraph */}
              <div className="col-12 col-sm-6 col-lg-6">
                <div className="content">
                  <h3>
                    Women <span>Rights</span> challenges
                  </h3>
                  <p>
                    We are working for women's rights regarding their education,
                    health, Entrepreneurship, legal and maternity matters. We
                    are working under the charter of women's rights . We
                    campaign to refuse under age and cousin marriages.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12">
            <div className="row">
              {/* Paragraph */}
              <div className="col-12 col-sm-6 col-lg-6">
                <div className="content">
                  <h3>
                    Woman <span>Rights</span> challenges
                  </h3>
                  <p>
                    We are working for women's rights regarding their education,
                    health, Entrepreneurship, legal and maternity matters. We
                    are working under the charter of women's rights . We
                    campaign to refuse under age and cousin marriages.
                  </p>
                </div>
              </div>

              {/* Image Slider */}
              <div className="col-12 col-sm-6 col-lg-6">
                <div
                  className="image-slider"
                  style={{
                    width: "100%",
                    height: "auto", // Maintain auto height based on content
                    overflow: "hidden",
                    margin: "0 auto",
                    marginTop: "20px", // Adjust margin for better spacing
                  }}
                >
                  <style jsx>{`
                    .slider-wrapper {
                      display: flex;
                      transition: transform 1s ease;
                      width: 200%; /* Adjusted for two images at a time */
                    }
                    .slider-image {
                      min-width: 50%; /* Display two images at a time */
                      height: 500px;
                      object-fit: cover;
                    }
                    .slider-controls {
                      display: flex;
                      justify-content: center;
                      margin-top: 10px;
                      gap: 10px;
                    }
                    .slider-dot {
                      width: 12px;
                      height: 12px;
                      border-radius: 50%;
                      background: #ccc;
                      border: none;
                      cursor: pointer;
                      transition: background 0.2s;
                    }
                    .slider-dot.active {
                      background: #333;
                    }

                    /* Responsive styles */
                    @media (max-width: 768px) {
                      .slider-image {
                        height: 300px; /* Adjust height on smaller screens */
                      }
                    }
                  `}</style>

                  {(() => {
                    const images = [slider1, slider2, "/images/slider2.jpg"];
                    const [current, setCurrent] = React.useState(0);

                    React.useEffect(() => {
                      const interval = setInterval(() => {
                        setCurrent((prev) => (prev + 1) % images.length);
                      }, 3000);
                      return () => clearInterval(interval);
                    }, []);

                    return (
                      <>
                        <div
                          className="slider-wrapper"
                          style={{
                            transform: `translateX(-${current * 50}%)`, // Adjusted for 50% width of the images
                          }}
                        >
                          {images.map((src, idx) => (
                            <Image
                              key={idx}
                              src={src}
                              alt={`Slider ${idx + 1}`}
                              width={600}
                              height={500}
                              className="slider-image"
                            />
                          ))}
                        </div>
                        <div className="slider-controls">
                          {images.map((_, idx) => (
                            <button
                              key={idx}
                              className={`slider-dot${
                                current === idx ? " active" : ""
                              }`}
                              onClick={() => setCurrent(idx)}
                              aria-label={`Go to slide ${idx + 1}`}
                            />
                          ))}
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            </div>
          </div>
            <div className="col-12">
            <div className="row">
              {/* Image Slider */}
              <div className="col-12 col-sm-6 col-lg-6">
                <div
                  className="image-slider"
                  style={{
                    width: "100%",
                    height: "auto", // Maintain auto height based on content
                    overflow: "hidden",
                    margin: "0 auto",
                    marginTop: "20px", // Adjust margin for better spacing
                  }}
                >
                  <style jsx>{`
                    .slider-wrapper {
                      display: flex;
                      transition: transform 2s ease;
                      width: 200%; /* Adjusted for two images at a time */
                    }
                    .slider-image {
                      min-width: 50%; /* Display two images at a time */
                      height: 500px;
                      object-fit: cover;
                    }
                    .slider-controls {
                      display: flex;
                      justify-content: center;
                      margin-top: 10px;
                      gap: 10px;
                    }
                    .slider-dot {
                      width: 12px;
                      height: 12px;
                      border-radius: 50%;
                      background: #ccc;
                      border: none;
                      cursor: pointer;
                      transition: background 0.2s;
                    }
                    .slider-dot.active {
                      background: #333;
                    }

                    /* Responsive styles */
                    @media (max-width: 768px) {
                      .slider-image {
                        height: 300px; /* Adjust height on smaller screens */
                      }
                    }
                  `}</style>

                  {(() => {
                    const images = [slider1, slider2, "/images/slider2.jpg"];
                    const [current, setCurrent] = React.useState(0);

                    React.useEffect(() => {
                      const interval = setInterval(() => {
                        setCurrent((prev) => (prev + 1) % images.length);
                      }, 3000);
                      return () => clearInterval(interval);
                    }, []);

                    return (
                      <>
                        <div
                          className="slider-wrapper"
                          style={{
                            transform: `translateX(-${current * 50}%)`, // Adjusted for 50% width of the images
                          }}
                        >
                          {images.map((src, idx) => (
                            <Image
                              key={idx}
                              src={src}
                              alt={`Slider ${idx + 1}`}
                              width={600}
                              height={500}
                              className="slider-image"
                            />
                          ))}
                        </div>
                        <div className="slider-controls">
                          {images.map((_, idx) => (
                            <button
                              key={idx}
                              className={`slider-dot${
                                current === idx ? " active" : ""
                              }`}
                              onClick={() => setCurrent(idx)}
                              aria-label={`Go to slide ${idx + 1}`}
                            />
                          ))}
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>

              {/* Paragraph */}
              <div className="col-12 col-sm-6 col-lg-6">
                <div className="content">
                  <h3>
                    Climate <span>challenges</span>
                  </h3>
                  <p>
                    Climate change effects are huge, floods, earth quicks,
                    landslides in hilly areas and heat waves, damaging everyone
                    especially agriculture and agriculture based labor.
                    Corporate Social Responsibility (CSR) funds can support
                    these efforts by investing in green technologies, community
                    resilience, and R&D for sustainable industrial practices,
                    ensuring a balanced approach to economic growth and
                    environmental protection.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12">
            <div className="row">
              {/* Image Slider */}
              <div className="col-12 col-sm-6 col-lg-6">
                <div
                  className="image-slider"
                  style={{
                    width: "100%",
                    height: "auto", // Maintain auto height based on content
                    overflow: "hidden",
                    margin: "0 auto",
                    marginTop: "20px", // Adjust margin for better spacing
                  }}
                >
                  <style jsx>{`
                    .slider-wrapper {
                      display: flex;
                      transition: transform 2s ease;
                      width: 200%; /* Adjusted for two images at a time */
                    }
                    .slider-image {
                      min-width: 50%; /* Display two images at a time */
                      height: 500px;
                      object-fit: cover;
                    }
                    .slider-controls {
                      display: flex;
                      justify-content: center;
                      margin-top: 10px;
                      gap: 10px;
                    }
                    .slider-dot {
                      width: 12px;
                      height: 12px;
                      border-radius: 50%;
                      background: #ccc;
                      border: none;
                      cursor: pointer;
                      transition: background 0.2s;
                    }
                    .slider-dot.active {
                      background: #333;
                    }

                    /* Responsive styles */
                    @media (max-width: 768px) {
                      .slider-image {
                        height: 300px; /* Adjust height on smaller screens */
                      }
                    }
                  `}</style>

                  {(() => {
                    const images = [slider1, slider2, "/images/slider2.jpg"];
                    const [current, setCurrent] = React.useState(0);

                    React.useEffect(() => {
                      const interval = setInterval(() => {
                        setCurrent((prev) => (prev + 1) % images.length);
                      }, 3000);
                      return () => clearInterval(interval);
                    }, []);

                    return (
                      <>
                        <div
                          className="slider-wrapper"
                          style={{
                            transform: `translateX(-${current * 50}%)`, // Adjusted for 50% width of the images
                          }}
                        >
                          {images.map((src, idx) => (
                            <Image
                              key={idx}
                              src={src}
                              alt={`Slider ${idx + 1}`}
                              width={600}
                              height={500}
                              className="slider-image"
                            />
                          ))}
                        </div>
                        <div className="slider-controls">
                          {images.map((_, idx) => (
                            <button
                              key={idx}
                              className={`slider-dot${
                                current === idx ? " active" : ""
                              }`}
                              onClick={() => setCurrent(idx)}
                              aria-label={`Go to slide ${idx + 1}`}
                            />
                          ))}
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>

              {/* Paragraph */}
              <div className="col-12 col-sm-6 col-lg-6">
                <div className="content">
                  <h3>
                    Child <span>Rights</span> challenges
                  </h3>
                  <p>
                    Climate change effects are huge, floods, earth quicks,
                    landslides in hilly areas and heat waves, damaging everyone
                    especially agriculture and agriculture based labor.
                    Corporate Social Responsibility (CSR) funds can support
                    these efforts by investing in green technologies, community
                    resilience, and R&D for sustainable industrial practices,
                    ensuring a balanced approach to economic growth and
                    environmental protection.
                  </p>
                </div>
              </div>
            </div>
          </div>
          

          

          {/* Add more sections here if needed */}
        </div>
        
      </div>
    </section>
  );
};

export default FunFact;
