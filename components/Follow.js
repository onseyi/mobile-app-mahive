import React, {useRef, useState, useEffect} from 'react'
import { StyleSheet, View, TouchableOpacity, TextInput } from 'react-native'
import { userFollowing, userFollowArtist } from '../api/listings'
import { useNavigation } from '@react-navigation/native';
import { colours } from '../constants';
import TextSemibold from '../constants/TextSemibold';
import axios from 'axios'

const Follow = ({mUser, aId, aName, aImage}) => {
  const navigation = useNavigation();
  const [artFollow, setArtfollow] = useState([]);
  const [fwname, setFwname] = useState("Follow");
  const [user_id, setUserid] = useState('');
  const [artist_id, setArtid] = useState('');
  const [artist_name, setArtname] = useState('');
  const [follow_type, setType] = useState('');
  const [follow_image, setArtimage] = useState('');
  const artist = 'artist';
  const mountedRef = useRef(true);


  useEffect(() => {
      axios.get(userFollowArtist + mUser +'/'+ aId)
        .then((response) => {
            if (!mountedRef.current) return null
            setArtfollow(response.data)
        })
        .catch(error => {
            if (!mountedRef.current) return null
            console.log(error)
        });
  }, []);
  

  const pressHandle = () => {
    setFwname("Following")
    axios.post(userFollowing, {
        user_id: user_id || mUser,
        artist_id: artist_id || aId,
        artist_name: artist_name || aName,
        follow_type: follow_type || artist,
        follow_image: follow_image || aImage
    })
    .then(response => {
      console.log(response.data);
    })
    .catch(error => { 
        console.log(error.response)
    });
}

  return (
              <View>
                            <TextInput
                                style={styles.hiddenText} 
                                onChangeText={text => setUserid(text)}
                                placeholder="userid"
                                defaultValue={mUser}
                            />
                            <TextInput
                                style={styles.hiddenText} 
                                onChangeText={text => setArtid(text)}
                                placeholder="artistid"
                                defaultValue={aId}
                            />
                            <TextInput
                                style={styles.hiddenText} 
                                onChangeText={text => setArtname(text)}
                                placeholder="artist name"
                                defaultValue={aName}
                            />
                            <TextInput
                                style={styles.hiddenText} 
                                onChangeText={text => setType(text)}
                                placeholder="name type"
                                defaultValue="artist"
                            />
                            <TextInput
                                style={styles.hiddenText} 
                                onChangeText={text => setArtimage(text)}
                                placeholder="artist image"
                                defaultValue={aImage}
                            />


                            { mUser ? 
                                    <>                                
                                    {artFollow.length > 0 ? 
                                            <TouchableOpacity
                                                disabled={true}
                                                style={ styles.btnLine }
                                            >
                                                <TextSemibold style={styles.bTxt}>
                                                    Following
                                                </TextSemibold>
                                            </TouchableOpacity>
                                    :
                                            <TouchableOpacity
                                                disabled={fwname == 'Following' ? true : false}
                                                onPress={pressHandle}
                                                style={ styles.btnLine }
                                            >
                                                <TextSemibold style={styles.bTxt}>
                                                    {fwname}
                                                </TextSemibold>
                                            </TouchableOpacity>
                                    }
                                    </>
                            :
                                    <TouchableOpacity
                                        onPress={()=> navigation.navigate("Login")}
                                        style={ styles.btnLine }
                                    >
                                        <TextSemibold style={styles.bTxt}>
                                            Follow
                                        </TextSemibold>
                                    </TouchableOpacity>
                            }                        
                </View>
  )
}

export default Follow

const styles = StyleSheet.create({
  btnLine:{
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colours.purple,
    borderRadius: 5,
    padding: 8
  },
  bTxt:{
      fontSize: 13,
      color: colours.purple
  },
  hiddenText:{
      opacity: 0, 
      height: 0
  },
})