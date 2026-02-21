import Layouts from "@layouts/Layouts";

import { getSortedPostsData } from "@library/posts";

import PageBanner from "@components/PageBanner";
import CallToActionSection from "@components/sections/CallToAction";

const Story = ( props ) => {
  return (
    <Layouts 
      rightPanelBackground={"/img/person/bg-4.jpg"}
      rightPanelImg={"/img/person/4.png"}
    >
      <PageBanner pageTitle={"Success Story"} />
      
      {/* story */}
      <section>
          <div className="row">
              <div className="col-xl-6">

                  <div className="mil-section-title mil-up mil-left mil-mb-90">
                      <div className="mil-divider"></div>
                      <h3>Education:</h3>
                  </div>

                  <div className="mil-timeline mil-mb-90">
                      <div className="mil-timeline-track"></div>
                      <ul>
                          <li className="mil-up">
                              <div className="mil-item-head mil-mb-5">
                                  <h4>Try Catch Institute</h4>
                                  <div className="mil-text-sm">2022 - 2023</div>
                              </div>
                              <p className="mil-text-sm mil-mb-15">Data Science</p>
                              <p>Completed comprehensive coursework in Data Science, enhancing analytical capabilities for marketing insights.</p>
                          </li>
                          <li className="mil-up">
                              <div className="mil-item-head mil-mb-5">
                                  <h4>Thakur College Of Management</h4>
                                  <div className="mil-text-sm">2021 - 2023</div>
                              </div>
                              <p className="mil-text-sm mil-mb-15">Masters In Marketing 6.9 CGPA</p>
                              <p>Focused on advanced marketing strategies, consumer behavior, and brand management.</p>
                          </li>
                      </ul>
                  </div>

              </div>
              <div className="col-xl-6">

                  <div className="mil-section-title mil-up mil-left mil-mb-90">
                      <div className="mil-divider"></div>
                      <h3>Work:</h3>
                  </div>

                  <div className="mil-timeline mil-mb-90">
                      <div className="mil-timeline-track"></div>
                      <ul>
                          <li className="mil-up">
                              <div className="mil-item-head mil-mb-5">
                                  <h4>GMoney Pvt. Ltd</h4>
                                  <div className="mil-text-sm">Aug 2023 - Present</div>
                              </div>
                              <p className="mil-text-sm mil-mb-15">Marketing Manager</p>
                              <p>Generated 1 Crore+ in additional sales through WhatsApp marketing. Led offline branding, managed SEO/graphic team, and improved GMB reviews.</p>
                          </li>
                          <li className="mil-up">
                              <div className="mil-item-head mil-mb-5">
                                  <h4>Yellow Fashion</h4>
                                  <div className="mil-text-sm">Dec 2022 - Jul 2023</div>
                              </div>
                              <p className="mil-text-sm mil-mb-15">Digital Marketing Specialist</p>
                              <p>Scaled annual sales from 11 Lakhs to 2 Crore by expanding to overseas markets via Facebook Ads and email marketing. Improved overall ROI.</p>
                          </li>
                          <li className="mil-up">
                              <div className="mil-item-head mil-mb-5">
                                  <h4>SEHMBI Transmission</h4>
                                  <div className="mil-text-sm">Jul 2020 - Jul 2021</div>
                              </div>
                              <p className="mil-text-sm mil-mb-15">Digital Marketing Specialist</p>
                              <p>Increased monthly repair work significantly. Managed brand design, SEO, and Google/FB Ads, achieving top rankings.</p>
                          </li>
                          <li className="mil-up">
                              <div className="mil-item-head mil-mb-5">
                                  <h4>Sunanda Infotech Pvt. Ltd</h4>
                                  <div className="mil-text-sm">Jan 2019 - Feb 2020</div>
                              </div>
                              <p className="mil-text-sm mil-mb-15">Facebook Ads</p>
                              <p>Developed and executed high-performing FB campaigns. Optimized based on CTR, CPC, and ROAS. Improved seasonal promotions.</p>
                          </li>
                      </ul>
                  </div>

              </div>
          </div>
      </section>
      {/* story end */}

      <CallToActionSection />
    </Layouts>
  );
};
export default Story;

export async function getStaticProps() {
  const allPosts = getSortedPostsData();

  return {
    props: {
      posts: allPosts
    }
  }
}