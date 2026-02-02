import React, { useContext, useState, useEffect, useRef } from 'react'
import { View, StyleSheet, Dimensions, Text } from 'react-native'
import { countTicket, bookmarkEvent, countAttend, countListedE, countSoldTic, countTicketed } from '../api/listings';
import TextSemibold from '../constants/TextSemibold';
import { colours } from '../constants';
import TextRegular from '../constants/TextRegular';
import AuthContext from '../auth/context';
import axios from 'axios'

const { width } = Dimensions.get("window");

const CountData = () => {
  const { user, setUser } = useContext(AuthContext);
  const [numTicket, countMyticket] = useState([]);
  const [numBookmark, countBookmark] = useState([]);
  const [numAttend, countMyAttend] = useState([]);
  const [numListed, countListed] = useState([]);
  const [numSold, countSold] = useState([]);
  const [numTicketed, countMyTicketed] = useState([]);


  useEffect(() => {
    axios.all([
          axios.get(bookmarkEvent + user?.user?.user_id),
          axios.get(countAttend + user?.user?.user_id),
          axios.get(countTicket + user?.user?.user_id),
       ])
       .then(responseArr => {
          countBookmark(responseArr[0].data);
          countMyAttend(responseArr[1].data);
          countMyticket(responseArr[2].data); 
       })
       .catch(error => { console.log(error.responseArr) });
  }, []);

  useEffect(() => {
      axios.get(countListedE + user?.user?.user_id)
      .then(response => {
        countListed(response.data);
      })
      .catch(error => { console.log(error); });
  }, []);

  useEffect(() => {
    axios.all([
          axios.get(countSoldTic + user?.user?.user_id),
          axios.get(countTicketed + user?.user?.user_id),
       ])
       .then(responseArr => {
          countSold(responseArr[0].data);
          countMyTicketed(responseArr[1].data);           
       })
       .catch(error => { console.log(error.responseArr) });
  }, []);


  return (
    <View>
        {/* <Text>
            {numTicket.length}
        </Text> */}



            {user?.user?.user_type === 'user' ?  
                  <View style={styles.indicator}>
                    <View style={styles.sec}>
                      <TextRegular style={styles.numUser}>
                          {('0' + numTicket.length).slice(-2) }
                      </TextRegular>
                      <TextSemibold style={styles.labelUser}>My Ticket</TextSemibold>
                    </View>

                    <View style={styles.sec}>
                      <TextRegular style={styles.numUser}>
                          {('0' + numBookmark.length).slice(-2) }
                      </TextRegular>
                      <TextSemibold style={styles.labelUser}>My Bookmark</TextSemibold>
                    </View>

                    <View style={styles.sec}>
                      <TextRegular style={styles.numUser}>
                          {('0' + numAttend.length).slice(-2) }
                      </TextRegular>
                      <TextSemibold style={styles.labelUser}>Attendance</TextSemibold>
                    </View>
                  </View>
            : 
                <View style={styles.indicator}>
                  <View style={styles.sec}>
                    <TextRegular style={styles.numUser}>
                      {('0' + numSold.length).slice(-2) }                      
                    </TextRegular>
                    <TextSemibold style={styles.labelUser}>Ticket Sold</TextSemibold>
                  </View>

                  <View style={styles.sec}>
                    <TextRegular style={styles.numUser}>                  
                      {('0' + numListed.length).slice(-2) }                      
                    </TextRegular>
                    <TextSemibold style={styles.labelUser}>Listed Event</TextSemibold>
                  </View>

                  <View style={styles.sec}>
                    <TextRegular style={styles.numUser}>
                      {('0' + numTicketed.length).slice(-2) }                       
                    </TextRegular>
                    <TextSemibold style={styles.labelUser}>Ticketed Event</TextSemibold>
                  </View>
                </View>
            }

    </View>
  )
}

export default CountData

const styles = StyleSheet.create({
  indicator:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 45,
    width,
    height: 100,
    borderColor: colours.gray0,
    borderBottomWidth: 1,
  },
  sec:{
    justifyContent: 'center',
    alignItems: 'center'
  },
  numUser:{
    fontSize: 30,
    color: colours.darkPurple
  },
  labelUser:{
    fontSize: 10,
    color: colours.purple
  },
})