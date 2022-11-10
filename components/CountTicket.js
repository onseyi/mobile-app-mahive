import React, { useState, useContext, useEffect, useRef } from 'react'
import { StyleSheet, View } from 'react-native'
import TextRegular from '../constants/TextRegular';
import { colours } from '../constants';
import { boughtEticket } from '../api/listings';
import AuthContext from '../auth/context';
import axios from 'axios'

const CountTicket = ({etick}) => {
    const { user } = useContext(AuthContext);   
    const [bTicket, setBticket] = useState([]);
    const mountedRef = useRef(true);

    const getData = () => {
        axios.get(boughtEticket + user?.user?.user_id +'/'+etick)
        .then((response) => {
            if (!mountedRef.current) return null
            setBticket(response.data)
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
        <View>
            <TextRegular style={styles.numUser} >
                {bTicket.length}
            </TextRegular>
        </View>
    )
}

export default CountTicket

const styles = StyleSheet.create({
    numUser:{
        fontSize: 30,
        color: colours.purple
    }
})