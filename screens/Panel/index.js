import React, { useContext, useEffect, useState } from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, TouchableOpacity, FlatList, Image, ActivityIndicator } from 'react-native'
// import { Image } from 'react-native-expo-image-cache'
import { colours } from '../../constants';
import { Entypo, MaterialIcons, AntDesign } from '@expo/vector-icons';
import TextSemibold from '../../constants/TextSemibold';
import { PanelList, CountData } from '../../components'
import { panelList, vendorList } from '../../constants/dummyData';
import { userban, imageUpload } from '../../api/listings';
import AuthContext from '../../auth/context';
import TextBold from '../../constants/TextBold';
import styles from './styles';
import * as ImagePicker from 'expo-image-picker';
import authStorage from '../../auth/storage';
import TextRegular from '../../constants/TextRegular';
import axios from 'axios'

const Panel = ({ navigation }) => {
  const { user, setUser } = useContext(AuthContext);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false)

  
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (result.cancelled)
      return
    if (!result.cancelled) { setImage(result.uri); }
    let form_data = new FormData();
    let filename = result.uri.split('/').pop();

    let match = /\.(\w+)$/.exec(filename);
    let type = match ? `image/${match[1]}` : `image`;
    form_data.append('dimage', {
      uri: result.uri,
      type,
      name: filename
    })
    let userId = user?.user?.user_id
    var config = {
      method: "post",
      headers: {
        Accept: "application/json",
        "Content-Type": "multipart/form-data",
      },
      body: form_data,
    };
    setLoading(true)
    fetch(imageUpload + userId, config)
      .then((res) => res.json())
      .then((data) => {
        setLoading(false)
        if (data?.errors) {
          alert(data?.errors?.dimage?.[0])
        }
        else {
          alert("Profile picture uploaded!");
          let updatedValue = user
          updatedValue.user.user_image = data?.ImageUpload
          setUser(updatedValue)
          authStorage.storeToken(JSON.stringify(updatedValue))
        }
      })
      .catch((err) => {
        setLoading(false)
        console.log('error  ', err)
      });
  }

  const handleLogout = () => {
    setUser(null);
    authStorage.removeToken();
  }

  useEffect(() => {
    if (user) {
      let updatedValue = user
      updatedValue.user.firstLogin = 0
      setUser(updatedValue)
      authStorage.storeToken(JSON.stringify(updatedValue))
    }
  }, [])

  return (
    <View style={styles.container}>

      <View style={styles.panelHeader}>
        <View style={styles.avatar}>
          {image
            ? <Image source={{ uri: image }} style={styles.userSz} />
            :
            <Image source={{ uri: userban + '/' + user?.user?.user_image }} style={styles.userSz} />
          }

          <TouchableOpacity style={styles.aPosition} onPress={pickImage}>
            <Entypo name="camera" size={16} color={colours.darkPurple} />
          </TouchableOpacity>
        </View>

        <TextBold style={styles.wTxt}>
          Hi, {user?.user?.name}
        </TextBold>
        <TextSemibold style={styles.sTxt}>{user?.user?.user_type}</TextSemibold>
        {loading &&
          <ActivityIndicator style={{ alignSelf: 'center', marginTop: 10 }} size={'large'} color={'white'} />
        }
      </View>



      <View>
            <CountData  />
      </View>



      <View style={styles.listCover}>
        <FlatList
          data={user?.user?.user_type === 'user' ? vendorList : panelList}
          listKey="panel-list"
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            return (
              <PanelList
                panel_url={item.panel_url}
                panel_icon={item.panel_icon}
                panel_name={item.panel_name}
              />
            )
          }}
          ListFooterComponent={
            <TouchableOpacity onPress={handleLogout}>
              <View style={styles.listInner} >

                <View style={styles.listRow} >
                  <View style={styles.iconCv}>
                    <AntDesign name="logout" size={18} color={colours.purple} />
                  </View>

                  <TextSemibold>Logout</TextSemibold>
                </View>

                <MaterialIcons name="keyboard-arrow-right" size={26} color={colours.gray5} />
              </View>
            </TouchableOpacity>
          }
        />
      </View>

      <StatusBar style="auto" />
    </View>
  )
}

export default Panel