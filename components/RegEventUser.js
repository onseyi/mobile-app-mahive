import React, {useEffect, useState, useRef} from 'react'
import { StyleSheet, View } from 'react-native'
import { numRegisterEventUrs } from '../api/listings'
import { colours } from '../constants'
import TextRegular from '../constants/TextRegular'
import TextSemibold from '../constants/TextSemibold'
import axios from 'axios'

const RegEventUser = ({eid}) => {
    const [regEventUsr, setRegEventUsr] = useState([]);
    const mountedRef = useRef(true);

    const getData = () => {
        axios.get(numRegisterEventUrs + eid)
        .then((response) => {
            if (!mountedRef.current) return null
            setRegEventUsr(response.data)
        })
        .catch(error => { 
            if (!mountedRef.current) return null
            console.log(error) 
        });
    }

    useEffect(() => {
        getData();
        return () => {
            mountedRef.current = false
        }        
    }, []);

    return (
        <View style={styles.sec}>
            <TextRegular style={styles.numUser}>
                {('0' + regEventUsr.length).slice(-2) }
            </TextRegular>
            <TextSemibold style={styles.labelUser}>Registered User</TextSemibold>
        </View>
    )
}

export default RegEventUser

const styles = StyleSheet.create({
    sec:{
        justifyContent: 'center',
        alignItems: 'center'
    },
    numUser:{
        fontSize: 28,
        color: colours.darkPurple
    },
    labelUser:{
        fontSize: 10,
        color: colours.purple
    },
})