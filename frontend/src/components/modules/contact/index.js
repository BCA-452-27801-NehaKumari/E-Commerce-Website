import "./Contact.css";
import MetaData from "../../layout/MetaData";
import AppWrap from "../../hoc/AppWrap";
import { HiGlobe, HiMail, HiPhone } from "react-icons/hi";

const Index = () => {
  return (
    <div className="app__top-margin">
      <MetaData title="Contact Us -  FlipCart-Clone"/>

      <div className="flex-container">
        <div className="app__flex-card">
          <h1
            style={{
              textAlign: "center",
            }}
          >
            Contact Us
          </h1>

          <div className="contact-container">
            <div className="custom-item-tile">
              <div className="leading">
                <HiMail
                  style={{
                    width: "2rem",
                    height: "2rem",
                  }}
                />
              </div>

              <div className="trailing">
                <a
                  href="mailto:neha.bcastudent23.27801@cimage.in"
                  target="_blank"
                  rel="noreferrer"
                >
                 neha.bcastudent23.27801@cimage.in
                </a>
              </div>
            </div>

            <div className="custom-item-tile">
              <div className="leading">
                <HiPhone
                  style={{
                    width: "2rem",
                    height: "2rem",
                  }}
                />
              </div>

              <div className="trailing">
                <a href="tel:+91 8235386722" target="_blank" rel="noreferrer">
                  +91 8235386722
                </a>
              </div>
            </div>

            
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppWrap(Index);
