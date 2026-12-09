import React, { useState, useEffect } from 'react';
import './styles/home.css'
import { FaCartArrowDown, FaUserAlt, FaSafari, FaTasks, FaCar } from 'react-icons/fa';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/js/dist/dropdown';
import 'bootstrap/js/dist/collapse';
import image3 from '../components/images/corn-purple.png';
import image4 from '../components/images/apple-whole-solid.png';
import image5 from '../components/images/person-walking-arrow-right-solid.png';
import image6 from '../components/images/book-open-reader-solid.png';
import image7 from '../components/images/building-columns-solid.png';
import image8 from '../components/images/landmark-dome-solid.png';
import image9 from '../components/images/wheat-awn-solid.png';
import Dashboard from '../DataTable/Dashboard';
import axios from "axios";
import arfMockData  from '../../../mockData/Arf-mock';


function Home() {

  const [regCount, setRegCount] = useState(0);
  const [cornCount, setCornCount] = useState(0);
  const [lguCount, setlguCount] = useState(0);
  const [resCount, setResCount] = useState(0);
  const [walkinCount, setWalkinCount] = useState(0);
  const [HvcCount, setHvcCount] = useState(0);
  const [riceCount, setRiceCount] = useState(0);
  const [GaCount, setGaCount] = useState(0);


  const [counts, setCounts] = useState({
    reg: 0, corn: 0, lgu: 0, research: 0,
    walkin: 0, hvc: 0, rice: 0, govtAgency: 0,
  });

  const countByType = (data, type) => {
    return data.filter((item) => item.clientType === type).length;
  }
  useEffect(() => {
    setCounts({
      reg: countByType(arfMockData, "Regulatory"),
      corn: countByType(arfMockData, "Corn Program"),
      lgu: countByType(arfMockData, "LGU"),
      research: countByType(arfMockData, "Research"),
      rice: countByType(arfMockData, "Rice Program"),
      hvc: countByType(arfMockData, "High Value Crops Program"),
      govtAgency: countByType(arfMockData, "Government Agency"),
      // walk-in: adjust to whatever your app treats as walk-in
      walkin: arfMockData.filter((item) =>
        ["Student", "Private", "Farmer"].includes(item.clientType)
      ).length,
    });
  }, []);


  return (
    <>

      {/*<div className='content'>
        <div className="row d-flex g-4 px-4 pt-3">

          <div className="col-6 col-xl-3">
            <div className='bg-primary'>
              <div className='container-fluid bg-danger p-4'>
                <div className="row">
                  <div className="col bg-primary">1</div>
                  <div className="col bg-success">2</div>
                </div>
              </div>
              <div className='container-fluid bg-warning d-flex'>
                <Link
                  className='text-white nav-link ms-auto p-0 pe-2'
                  to="/Dco/Walkin/"
                >
                  view more
                </Link>
              </div>
            </div>
          </div>


          <div className="col-6 col-xl-3">
            <div className='bg-primary'>
              <div className='container-fluid bg-danger p-4'>
                2


              </div>
              <div className='container-fluid bg-warning d-flex'>
                <Link
                  className='text-white nav-link ms-auto p-0 pe-2'
                  to="/Dco/Walkin/"
                >
                  view more
                </Link>
              </div>
            </div>
          </div>
          <div className="col-6 col-xl-3">
            <div className='bg-primary'>
              <div className='container-fluid bg-danger p-4'>

                3

              </div>
              <div className='container-fluid bg-warning d-flex'>
                <Link
                  className='text-white nav-link ms-auto p-0 pe-2'
                  to="/Dco/Walkin/"
                >
                  view more
                </Link>
              </div>
            </div>
          </div>
          <div className="col-6 col-xl-3">
            <div className='bg-primary'>
              <div className='container-fluid bg-danger p-4'>
                4
              </div>
              <div className='container-fluid bg-warning d-flex'>
                <Link
                  className='text-white nav-link ms-auto p-0 pe-2'
                  to="/Dco/Walkin/"
                >
                  view more
                </Link>
              </div>
            </div>
          </div>
        </div>


        <div className="row d-flex g-4 px-4 pt-3">

          <div className="col-6 col-xl-3">
            <div className='bg-primary'>
              <div className='container-fluid bg-danger p-4'>
                5
              </div>
              <div className='container-fluid bg-warning d-flex'>
                <Link
                  className='text-white nav-link ms-auto p-0 pe-2'
                  to="/Dco/Walkin/"
                >
                  view more
                </Link>
              </div>
            </div>
          </div>


          <div className="col-6 col-xl-3">
            <div className='bg-primary'>
              <div className='container-fluid bg-danger p-4'>

                6

              </div>
              <div className='container-fluid bg-warning d-flex'>
                <Link
                  className='text-white nav-link ms-auto p-0 pe-2'
                  to="/Dco/Walkin/"
                >
                  view more
                </Link>
              </div>
            </div>
          </div>
          <div className="col-6 col-xl-3">
            <div className='bg-primary'>
              <div className='container-fluid bg-danger p-4'>

                7

              </div>
              <div className='container-fluid bg-warning d-flex'>
                <Link
                  className='text-white nav-link ms-auto p-0 pe-2'
                  to="/Dco/Walkin/"
                >
                  view more
                </Link>
              </div>
            </div>
          </div>
          <div className="col-6 col-xl-3">
            <div className='bg-primary'>
              <div className='container-fluid bg-danger p-4'>
                8
              </div>
              <div className='container-fluid bg-warning d-flex'>
                <Link
                  className='text-white nav-link ms-auto p-0 pe-2'
                  to="/Dco/Walkin/"
                >
                  view more
                </Link>
              </div>
            </div>
          </div>
        </div>

      </div> */}

      <div className='d-flex container-fluid home mt-4'>
        <div className='content container-fluid mt-1'>

          {/*NEW DASHBOARD CARDS DESIGN ROW 1*/}
          <div className='row d-flex'>
            {/*WALIK-IN CARD */}
            <div className='col mb-3'>
              <div className='container border border-2 bg-light p-0 shadow-sm rounded'>
                <div className='d-flex align-items-center mb-3 ms-4 mt-3'>
                  <div className='me-3'>
                    <h3 className='fs-2'>{counts.walkin}</h3>
                    <p className='fs-5 mb-0'>Walk-in</p>
                  </div>
                  <div className='ms-4'>
                    <img
                      src={image5}
                      alt="description"
                      className='image2-style'
                      style={{ maxWidth: '150px', height: 'auto' }}
                    />
                  </div>
                </div>
                <div
                  className='d-flex container rounded-bottom-1'
                  style={{ backgroundColor: "#339399", }}
                >
                  <Link
                    className='text-white nav-link ms-auto p-0'
                    to="/Dco/Walkin/"
                  >
                    view more
                  </Link>
                </div>
              </div>
            </div>


            {/*REGULATORY CARD */}
            <div className='col mb-3'>
              <div className='container border border-2 bg-light p-0 shadow-sm rounded'>
                <div className='d-flex align-items-center mb-3 ms-4 mt-3'>
                  <div className='me-3'>
                    <h3 className='fs-2'>{counts.reg}</h3>
                    <p className='fs-5 mb-0'>Regulatory</p>
                  </div>
                  <i className="bi bi-shield-fill-check fs-1" style={{ color: "#C7CF6F" }}></i>
                </div>
                <div
                  className='d-flex container rounded-bottom-1'
                  style={{ backgroundColor: "#C7CF6F", }}
                >
                  <Link
                    className='text-white nav-link ms-auto p-0'
                    to="/Dco/Regulatory/"
                  >
                    view more
                  </Link>
                </div>
              </div>
            </div>


            {/*CORN PROGRAM CARD */}
            <div className='col mb-3'>
              <div className='container border border-2 bg-light p-0 shadow-sm rounded'>
                <div className='d-flex align-items-center mb-3 ms-4 mt-3'>
                  <div className='me-3'>
                    <h3 className='fs-2'>{counts.corn}</h3>
                    <p className='fs-5 mb-0'>Corn Program</p>
                  </div>
                  <div className='ms-4'>
                    <img
                      src={image3}
                      alt="description"
                      className='image2-style'
                      style={{ maxWidth: '150px', height: 'auto' }}
                    />
                  </div>
                </div>
                <div
                  className='d-flex container rounded-bottom-1'
                  style={{ backgroundColor: "#777CFF", }}
                >
                  <Link
                    className='text-white nav-link ms-auto p-0'
                    to="/Dco/CornProgram/"
                  >
                    view more
                  </Link>
                </div>
              </div>
            </div>


            {/*LGU CARD */}
            <div className='col mb-3'>
              <div className='container border border-2 bg-light p-0 shadow-sm rounded'>
                <div className='d-flex align-items-center mb-3 ms-4 mt-3'>
                  <div className='me-3'>
                    <h3 className='fs-2'>{counts.lgu}</h3>
                    <p className='fs-5 mb-0'>LGU</p>
                  </div>
                  <div className='ms-4'>
                    <img
                      src={image7}
                      alt="description"
                      className='image2-style'
                      style={{ maxWidth: '150px', height: 'auto' }}
                    />
                  </div>
                </div>
                <div
                  className='d-flex container rounded-bottom-1'
                  style={{ backgroundColor: "#EC8187", }}
                >
                  <Link
                    className='text-white nav-link ms-auto p-0'
                    to="/Dco/LGU/"
                  >
                    view more
                  </Link>
                </div>
              </div>
            </div>

          </div>


          {/*NEW DASHBOARD CARDS DESIGN ROW 2*/}
          <div className='row d-flex'>

            {/*HIGH VALUE CROPS CARD */}
            <div className='col mb-3 '>
              <div className='container border border-2 bg-light p-0 shadow-sm rounded'>
                <div className='d-flex align-items-center mb-3 ms-4 mt-3'>
                  <div className='me-3'>
                    <h3 className='fs-2'>{counts.hvc}</h3>
                    <p className='fs-5 mb-0'>High Value Crops</p>
                  </div>
                  <div className='ms-4'>
                    <img
                      src={image4}
                      alt="description"
                      className='image2-style'
                      style={{ maxWidth: '150px', height: 'auto' }}
                    />
                  </div>
                </div>
                <div
                  className='d-flex container rounded-bottom-1'
                  style={{ backgroundColor: "#ff3a3aff", }}
                >
                  <Link
                    className='text-white nav-link ms-auto p-0'
                    to="/Dco/HVCrops/"
                  >
                    view more
                  </Link>
                </div>
              </div>
            </div>

            {/*RICE PROGRAM */}
            <div className='col mb-3 '>
              <div className='container border border-2 bg-light p-0 shadow-sm rounded'>
                <div className='d-flex align-items-center mb-3 ms-4 mt-3'>
                  <div className='me-3'>
                    <h3 className='fs-2'>{counts.rice}</h3>
                    <p className='fs-5 mb-0'>Rice Program</p>
                  </div>
                  <div className='ms-4'>
                    <img
                      src={image9}
                      alt="description"
                      className='image2-style'
                      style={{ maxWidth: '150px', height: 'auto' }}
                    />
                  </div>
                </div>
                <div
                  className='d-flex container rounded-bottom-1'
                  style={{ backgroundColor: "#8925fcff", }}
                >
                  <Link
                    className='text-white nav-link ms-auto p-0'
                    to="/Dco/Rice Program/"
                  >
                    view more
                  </Link>
                </div>
              </div>
            </div>


            {/*GOVERNMENT AGENCY */}
            <div className='col mb-3 '>
              <div className='container border border-2 bg-light p-0 shadow-sm rounded'>
                <div className='d-flex align-items-center mb-3 ms-4 mt-3'>
                  <div className='me-3'>
                    <h3 className='fs-2'>{counts.govtAgency}</h3>
                    <p className='fs-5 mb-0'>Gov. Agency</p>
                  </div>
                  <div className='ms-4'>
                    <img
                      src={image8}
                      alt="description"
                      className='image2-style'
                      style={{ maxWidth: '150px', height: 'auto' }}
                    />
                  </div>
                </div>
                <div
                  className='d-flex container rounded-bottom-1'
                  style={{ backgroundColor: "#84d7f8ff", }}
                >
                  <Link
                    className='text-white nav-link ms-auto p-0'
                    to="/Dco/Government Agency/"
                  >
                    view more
                  </Link>
                </div>
              </div>
            </div>

            {/*RESEARCH CARD */}
            <div className='col mb-3'>
              <div className='container border border-2 bg-light p-0 shadow-sm rounded'>
                <div className='d-flex align-items-center mb-3 ms-4 mt-3'>
                  <div className='me-3'>
                    <h3 className='fs-2'>{counts.research}</h3>
                    <p className='fs-5 mb-0'>Research</p>
                  </div>
                  <div className='ms-4'>
                    <img
                      src={image6}
                      alt="description"
                      className='image2-style'
                      style={{ maxWidth: '150px', height: 'auto' }}
                    />
                  </div>
                </div>
                <div
                  className='d-flex container rounded-bottom-1'
                  style={{ backgroundColor: "#FCA625", }}
                >
                  <Link
                    className='text-white nav-link ms-auto p-0'
                    to="/Dco/Research/"
                  >
                    view more
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/*RECENT TRANSACTIONS */}
          <div>
            <div className="row">
              <div className="col-md">
                <Dashboard />
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Home;
