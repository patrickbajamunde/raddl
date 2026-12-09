import React, { useState, useEffect } from 'react'
import axios from 'axios'
import arfMockData from '../../../mockData/Arf-mock';
import RabiesData from './RabiesData'
import GeneralData from './GeneralData'
import { useParams, useLocation, useNavigate } from 'react-router-dom'

function RequestData() {

    const [requestData, setRequestData] = useState(null);
    const { id } = useParams()
    const location = useLocation();
    const backRoute = location.state?.from || "/Dco/Walkin/";
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = JSON.parse(localStorage.getItem('requestData')) || []
        setRequestData(fetchData.find(item => item.id === id));
    }, [id]);

    if (!requestData) return <p>Loading....</p>

    if(requestData.type === 'RABIES') {
        return <RabiesData requestData={requestData} setRequestData={setRequestData} id = {id}/>
    } else {
        return <GeneralData requestData={requestData} setRequestData={setRequestData} id = {id}/>
    }
}

export default RequestData