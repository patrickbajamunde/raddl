import axios from 'axios';
import { Page, Text, View, Document, StyleSheet, Image } from '@react-pdf/renderer';
import styles from './Styles';
import image1 from '../../analysts/components/images/DA5.jpg';
import image2 from '../../dco/components/images/unnamed.png'
import terms from './data/Terms';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { useEffect, useState } from 'react';
import Page1 from './ArfGenSample/Page1'
import Page2 from './ArfGenSample/Page2';
import Page3 from './ArfGenSample/Page3';

const ArfGenSample = ({ requestId, icon, disabledIcon }) => {

    const [request, setRequest] = useState(null)

    useEffect(() => {
        // Fetch request data using the requestId passed as a prop
        axios.get(`http://localhost:8003/api/client/getClient/${requestId}`)
            .then((response) => {
                setRequest(response.data);
            })
            .catch((error) => {
                console.error("Error fetching request:", error);
                setRequest(null);
            });
    }, [requestId]);

    
    const isChecked = (value, request) => {
        return (request ?? []).includes(value) ? styles.checkedBox : styles.checkbox;
    }

    const generatePdf = () => {
        if (!request || !request.data) return;


        const normalize = (str) => str?.trim().replace(/\s+/g, ' ') ?? '';

        return (
            <Document>
    
                <Page1 request={request}/>
                <Page2 request={request} />
                <Page3 request={request} />

            </Document>

        )
    }

    return (
        <>
            {request && request.data ? (
                <PDFDownloadLink document={generatePdf()} fileName={request.requestId} style={{ padding: 0 }}>
                    <button className="btn p-0 border-0">
                        {icon}
                    </button>
                </PDFDownloadLink>
            ) : (
                <button className="btn p-0 border-0" disabled>
                    {disabledIcon}
                </button>
            )}
        </>
    );

}

export default ArfGenSample