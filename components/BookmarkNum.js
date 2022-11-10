import React, {useEffect, useState, useContext, useRef} from 'react'
import { StyleSheet, View } from 'react-native'
import { countEventBk } from '../api/listings'
import { colours } from '../constants'
import TextRegular from '../constants/TextRegular'
import TextSemibold from '../constants/TextSemibold'
import axios from 'axios'

const BookmarkNum = ({eid}) => {
    const [eventBk, setEventBk] = useState([]);
    const mountedRef = useRef(true);

    const getData = () => {
        axios.get(countEventBk + eid)
        .then((response) => {
            if (!mountedRef.current) return null
            setEventBk(response.data)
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
                {('0' + eventBk.length).slice(-2) }
            </TextRegular>
            <TextSemibold style={styles.labelUser}>Ticket Sold</TextSemibold>
        </View>
    )
}

export default BookmarkNum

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