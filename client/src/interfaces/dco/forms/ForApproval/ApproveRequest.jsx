import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { useNavigate, useParams, Link, useLocation } from 'react-router-dom';
import ApproveRabies from './ApproveRabies';
import ApproveGeneral from './ApproveGeneral';
import arfMockData from '../../../../mockData/Arf-mock';


function ApproveRequest() {

    const common = {
        labAccessionNumber: "",
        requestId: "",
        recordId: "",
        clientType: "",
        clientName: "",
        clientAge: "",
        clientAddress: "",
        clientEmail: "",
        clientContact: "",
        clientGender: "",
        locOfFarm: "",
        barangay: "",
        municipality: "",
        province: "",
        contactNo: "",
        email: "",
    }

    

    const [request, setRequest] = useState({ ...common, data: {}});
    const { id } = useParams();

    useEffect(() => {
        const requestList = JSON.parse(localStorage.getItem('requestData')) || [];
        setRequest(requestList.find(item => item.id === id))
    }, [id]);

    if (!request) return <p>Loading...</p>

    if (request.type === 'RABIES') {
        return <ApproveRabies request={request} setRequest={setRequest} common={common} />
    } else {
        return <ApproveGeneral request={request} setRequest={setRequest} common={common} />
    }

}

export default ApproveRequest