import images from './images'
/*
export const eventData = [
    {
      id: 1,
      event_id: 'int91117',
      event_name: 'international global entreprenurship',
      event_category: 'event-four',
      category_name: 'carnivals and humanitarian',
      event_description: 'lorem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
      event_image: images.event1,
      event_state: 'lagos',
      venue_name: 'terra kulture',
      venue_address: 'tiamiyu savage street, lagos',
      latitude: '6.4251323',
      longitude: '3.4268301',
      start_date: 'Dec 28 2021',
      end_date: 'Dec 30 2021',
      start_time: '5:01 am',
      end_time: '5:49 pm',
      ticket_staue: 'active',
      artist_statue: 'active'
    },
    {
        id: 2,
        event_id: 'mak27117',
        event_name: 'maker tribe lagos: networking nigh',
        event_category: 'event-five',
        category_name: 'business and education',
        event_description: 'forem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event2,
        event_state: 'lagos',
        venue_name: 'national stadium',
        venue_address: 'lagos ikorodu express road',
        latitude: '6.4969586',
        longitude: '3.3646891',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: '',
        artist_statue: 'active'
    },
    {
        id: 3,
        event_id: 'ham12263',
        event_name: 'hamilton gardens arts festival',
        event_category: 'event-two',
        category_name: 'music, concerts and live band',
        event_description: 'porem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event3,
        event_state: 'ogun',
        venue_name: 'fela shrine',
        venue_address: 'adeleke street, ikeja',
        latitude: '6.601838',
        longitude: '3.3514864',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: '',
        artist_statue: 'inactive'
    },
    {
        id: 4,
        event_id: 'ann26043',
        event_name: 'annual nigeria tech summit',
        event_category: 'event-five',
        category_name: 'business and education',
        event_description: 'korem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event4,
        event_state: 'osun',
        venue_name: 'eko hotels & suites',
        venue_address: 'adetokunbo ademola street lagos',
        latitude: '6.426582799999998',
        longitude: '3.4301132',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: 'active',
        artist_statue: 'inactive'
    },
    {
        id: 5,
        event_id: 'abu16536',
        event_name: 'abuja international education fair',
        event_category: 'event-three',
        category_name: 'parties',
        event_description: 'morem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event5,
        event_state: 'abuja',
        venue_name: 'terra kulture',
        venue_address: 'tiamiyu savage street, lagos',
        latitude: '6.4251323',
        longitude: '3.4268301',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: '',
        artist_statue: 'inactive'
    },             
    {
        id: 6,
        event_id: 'the67490',
        event_name: 'the cabanas new years disco',
        event_category: 'event-seven',
        category_name: 'sports and outdoor',
        event_description: 'uorem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event6,
        event_state: 'oyo',
        venue_name: 'eko hotels & suites',
        venue_address: 'adetokunbo ademola street lagos',
        latitude: '6.426582799999998',
        longitude: '3.4301132',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: '',
        artist_statue: 'inactive'
    },
    {
        id: 7,
        event_id: 'ham12263',
        event_name: 'hamilton gardens arts festival',
        event_category: 'event-two',
        category_name: 'music, concerts and live band',
        event_description: 'porem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event3,
        event_state: 'ogun',
        venue_name: 'fela shrine',
        venue_address: 'adeleke street, ikeja',
        latitude: '6.601838',
        longitude: '3.3514864',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: '',
        artist_statue: 'inactive'
    },
    {
        id: 8,
        event_id: 'ann26043',
        event_name: 'annual nigeria tech summit',
        event_category: 'event-five',
        category_name: 'business and education',
        event_description: 'korem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event4,
        event_state: 'osun',
        venue_name: 'eko hotels & suites',
        venue_address: 'adetokunbo ademola street lagos',
        latitude: '6.426582799999998',
        longitude: '3.4301132',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: 'active',
        artist_statue: 'inactive'
    },       
]


export const banData = [
    {
      id: 1,
      event_id: 'int91117',
      event_name: 'international global entreprenurship',
      event_category: 'event-four',
      category_name: 'carnivals and humanitarian',
      event_description: 'lorem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
      event_image: images.event4,
      event_state: 'lagos',
      venue_name: 'terra kulture',
      venue_address: 'tiamiyu savage street, lagos',
      latitude: '6.4251323',
      longitude: '3.4268301',
      start_date: 'Dec 28 2021',
      end_date: 'Dec 30 2021',
      start_time: '5:01 am',
      end_time: '5:49 pm',
      ticket_staue: '',
      artist_statue: 'inactive'
    },
    {
        id: 2,
        event_id: 'mak27117',
        event_name: 'maker tribe lagos: networking nigh',
        event_category: 'event-five',
        category_name: 'business and education',
        event_description: 'forem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event2,
        event_state: 'lagos',
        venue_name: 'national stadium',
        venue_address: 'lagos ikorodu express road',
        latitude: '6.4969586',
        longitude: '3.3646891',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: 'active',
        artist_statue: 'active'
    },
    {
        id: 3,
        event_id: 'ham12263',
        event_name: 'hamilton gardens arts festival',
        event_category: 'event-two',
        category_name: 'music, concerts and live band',
        event_description: 'porem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event6,
        event_state: 'ogun',
        venue_name: 'fela shrine',
        venue_address: 'adeleke street, ikeja',
        latitude: '6.601838',
        longitude: '3.3514864',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: '',
        artist_statue: 'inactive'
    }
]


export const recentData = [
    {
      id: 1,
      event_id: 'int91117',
      event_name: 'international global entreprenurship',
      event_category: 'event-four',
      category_name: 'carnivals and humanitarian',
      event_description: 'lorem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
      event_image: images.event4,
      event_state: 'lagos',
      venue_name: 'terra kulture',
      venue_address: 'tiamiyu savage street, lagos',
      latitude: '6.4251323',
      longitude: '3.4268301',
      start_date: 'Dec 28 2021',
      end_date: 'Dec 30 2021',
      start_time: '5:01 am',
      end_time: '5:49 pm',
      ticket_staue: '',
      artist_statue: 'inactive'
    },
    {
        id: 2,
        event_id: 'mak27117',
        event_name: 'maker tribe lagos: networking nigh',
        event_category: 'event-five',
        category_name: 'business and education',
        event_description: 'forem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event2,
        event_state: 'lagos',
        venue_name: 'national stadium',
        venue_address: 'lagos ikorodu express road',
        latitude: '6.4969586',
        longitude: '3.3646891',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: 'active',
        artist_statue: 'inactive'
    },
    {
        id: 3,
        event_id: 'ham12263',
        event_name: 'hamilton gardens arts festival',
        event_category: 'event-two',
        category_name: 'music, concerts and live band',
        event_description: 'porem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event6,
        event_state: 'ogun',
        venue_name: 'fela shrine',
        venue_address: 'adeleke street, ikeja',
        latitude: '6.601838',
        longitude: '3.3514864',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: '',
        artist_statue: 'active'
    }
]

export const todayData = [
    {
      id: 1,
      event_id: 'int91117',
      event_name: 'international global entreprenurship',
      event_category: 'event-four',
      category_name: 'carnivals and humanitarian',
      event_description: 'lorem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
      event_image: images.event3,
      event_state: 'lagos',
      venue_name: 'terra kulture',
      venue_address: 'tiamiyu savage street, lagos',
      latitude: '6.4251323',
      longitude: '3.4268301',
      start_date: 'Dec 28 2021',
      end_date: 'Dec 30 2021',
      start_time: '5:01 am',
      end_time: '5:49 pm',
      ticket_staue: '',
      artist_statue: 'inactive'
    },
    {
        id: 2,
        event_id: 'mak27117',
        event_name: 'maker tribe lagos: networking nigh',
        event_category: 'event-five',
        category_name: 'business and education',
        event_description: 'forem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event1,
        event_state: 'lagos',
        venue_name: 'national stadium',
        venue_address: 'lagos ikorodu express road',
        latitude: '6.4969586',
        longitude: '3.3646891',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: '',
        artist_statue: 'inactive'
    },
    {
        id: 3,
        event_id: 'ham12263',
        event_name: 'hamilton gardens arts festival',
        event_category: 'event-two',
        category_name: 'music, concerts and live band',
        event_description: 'porem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event5,
        event_state: 'ogun',
        venue_name: 'fela shrine',
        venue_address: 'adeleke street, ikeja',
        latitude: '6.601838',
        longitude: '3.3514864',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: 'active',
        artist_statue: 'inactive'
    }
]


export const artistData = [
    {
        id: 1,
        artist_id: 'ola53300',
        artist_name: 'wizkid',
        artist_category: 'musician',
        artist_state: 'lagos',
        artist_description: 'yorem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text',
        artist_image: images.artist1,
        sound_statue: ''
    } ,     
    {
        id: 2,
        artist_id: 'bru17803',
        artist_name: 'davido',
        artist_category: 'musician',
        artist_state: 'ogun',
        artist_description: 'torem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text',
        artist_image: images.artist2,
        sound_statue: 'active'
    } ,  
    {
        id: 3,
        artist_id: 'dav96549',
        artist_name: 'bruna boy',
        artist_category: 'musician',
        artist_state: 'osun',
        artist_description: 'dorem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text',
        artist_image: images.artist3,
        sound_statue: ''
    } , 
    {
        id: 4,
        artist_id: 'wiz65899',
        artist_name: 'olamide',
        artist_category: 'musician',
        artist_state: 'lagos',
        artist_description: 'worem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text',
        artist_image: images.artist4,
        sound_statue: 'active'
    } , 
    {
        id: 5,
        artist_id: 'ade41400',
        artist_name: 'adekunle gold',
        artist_category: 'musician',
        artist_state: 'ekiti',
        artist_description: 'eorem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text',
        artist_image: images.artist5,
        sound_statue: ''
    }, 
    {
        id: 6,
        artist_id: 'oma650780',
        artist_name: 'omah lay',
        artist_category: 'musician',
        artist_state: 'lagos',
        artist_description: 'eorem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text',
        artist_image: images.artist6,
        sound_statue: 'active'
    }, 
    {
        id: 7,
        artist_id: 'bla00000',
        artist_name: 'blank',
        artist_category: 'musician',
        artist_state: 'ekiti',
        artist_description: 'eorem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text',
        artist_image: images.artist7,
    }                
]


export const venueData = [
    {
        id: 1,
        venue_id: 'ter69622',
        venue_name: 'terra kulture',
        venue_address: 'tiamiyu savage street',
        latitude: '6.4251323',
        longitude: '3.4268301',
        venue_category: 'venue-five',
        category_name: 'food, drinks and nightlife',
        venue_description: 'morem ipsum is simply dummy text of the printing and typesetting industry.',
        venue_image: images.venue1,
    },                
    {
        id: 2,
        venue_id: 'fel62520',
        venue_name: 'felas shrine',
        venue_address: 'adeleke street, ikeja',
        latitude: '6.4251323',
        longitude: '3.4268301',
        venue_category: 'venue-two',
        category_name: 'art, knoweledge and culture',
        venue_description: 'korem ipsum is simply dummy text of the printing and typesetting industry.',
        venue_image: images.venue2,
    },                
    {
        id: 3,
        venue_id: 'eko87225',
        venue_name: 'eko hotels & suites',
        venue_address: 'adetokunbo ademola street lagos',
        latitude: '6.426582799999998',
        longitude: '3.4301132',
        venue_category: 'venue-four',
        category_name: 'family',
        venue_description: 'gorem ipsum is simply dummy text of the printing and typesetting industry.',
        venue_image: images.venue3,
    },                
    {
        id: 4,
        venue_id: 'nat39301',
        venue_name: 'national stadium',
        venue_address: 'lagos ikorodu express road',
        latitude: '6.4969586',
        longitude: '3.3646891',
        venue_category: 'venue-one',
        category_name: 'adventure',
        venue_description: 'horem ipsum is simply dummy text of the printing and typesetting industry.',
        venue_image: images.venue4,
    }                
]


export const viewers = [
    {
        id: 1,
        profilePic: images.UserProfile3
    },
    {
        id: 2,
        profilePic: images.UserProfile4
    },
    {
        id: 3,
        profilePic: images.UserProfile1
    }
]

export const ChatUser = [
    {
        id: 1,
        user_id: 'int91117',
        user_name: 'Johnson',
        user_message: 'I like this event it work well for me and friends',
        profilePic: images.UserProfile3
    },
    {
        id: 2,
        user_id: 'dfr91117',
        user_name: 'Gladys',
        user_message: 'I like this event it work well for me and friends, I will be avaliable',
        profilePic: images.UserProfile4
    },
    {
        id: 3,
        user_id: 'poy91117',
        user_name: 'Mitchell',
        user_message: 'I like this event it work well for me and friends gooewell',
        profilePic: images.UserProfile1
    },
    {
        id: 4,
        user_id: 'mnb91117',
        user_name: 'Shawn',
        user_message: 'I will be avaliable fot it',
        profilePic: images.UserProfile2
    },
    {
        id: 5,
        user_id: 'scd91117',
        user_name: 'Victoria',
        user_message: 'I like this event it work well for me and my friends t it work well for me.',
        profilePic: images.UserProfile4
    },
    {
        id: 6,
        user_id: 'uyt91117',
        user_name: 'Philip',
        user_message: 'I like this event it work well for me and friends',
        profilePic: images.UserProfile3
    },
    {
        id: 7,
        user_id: 'dfr91117',
        user_name: 'Gladys',
        user_message: 'I like this event it work well for me and friends, I will be avaliable',
        profilePic: images.UserProfile4
    },
    {
        id: 8,
        user_id: 'poy91117',
        user_name: 'Mitchell',
        user_message: 'I like this event it work well for me and friends gooewell',
        profilePic: images.UserProfile1
    },
    {
        id: 9,
        user_id: 'mnb91117',
        user_name: 'Shawn',
        user_message: 'I will be avaliable fot it',
        profilePic: images.UserProfile2
    },
]

export const ManagEvent = [
    {
      id: 1,
      event_id: 'int91117',
      event_name: 'international global entreprenurship',
      event_image: images.event1,
      event_state: 'lagos',
      venue_name: 'terra kulture',
      venue_address: 'tiamiyu savage street, lagos',
      start_date: 'Dec 28 2021',
      ticket_sold: '22',
      user_view: '15',
      attend_event: '73',
      bookmark: '30'
    },
    {
        id: 2,
        event_id: 'ham12263',
        event_name: 'hamilton gardens arts festival',
        event_image: images.event3,
        event_state: 'lagos',
        venue_name: 'national stadium',
        venue_address: 'lagos ikorodu express road',
        start_date: 'Jan 28 2021',
        ticket_sold: '45',
        user_view: '88',
        attend_event: '12',
        bookmark: '105'
    },
    {
        id: 3,
        event_id: 'mak27117',
        event_name: 'maker tribe lagos: networking nigh',
        event_image: images.event2,
        event_state: 'lagos',
        venue_name: 'terra kulture',
        venue_address: 'tiamiyu savage street, lagos',
        start_date: 'Dec 28 2021',
        ticket_sold: '37',
        user_view: '89',
        attend_event: '23',
        bookmark: '56'
    },
    {
        id: 4,
        event_id: 'the67490',
        event_name: 'the cabanas new years disco',
        event_image: images.event4,
        event_state: 'lagos',
        venue_name: 'terra kulture',
        venue_address: 'tiamiyu savage street, lagos',
        start_date: 'Dec 28 2021',
        ticket_sold: '37',
        user_view: '89',
        attend_event: '23',
        bookmark: '56'
    },
]


export const bookMark = [
    {
      id: 1,
      event_id: 'int91117',
      event_name: 'international global entreprenurship',
      event_category: 'event-four',
      category_name: 'carnivals and humanitarian',
      event_description: 'lorem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
      event_image: images.event1,
      event_state: 'lagos',
      venue_name: 'terra kulture',
      venue_address: 'tiamiyu savage street, lagos',
      latitude: '6.4251323',
      longitude: '3.4268301',
      start_date: 'Dec 28 2021',
      end_date: 'Dec 30 2021',
      start_time: '5:01 am',
      end_time: '5:49 pm',
      ticket_staue: 'active',
      artist_statue: 'active'
    },
    {
        id: 2,
        event_id: 'mak27117',
        event_name: 'maker tribe lagos: networking nigh',
        event_category: 'event-five',
        category_name: 'business and education',
        event_description: 'forem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event2,
        event_state: 'lagos',
        venue_name: 'national stadium',
        venue_address: 'lagos ikorodu express road',
        latitude: '6.4969586',
        longitude: '3.3646891',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: '',
        artist_statue: 'active'
    },
    {
        id: 3,
        event_id: 'ham12263',
        event_name: 'hamilton gardens arts festival',
        event_category: 'event-two',
        category_name: 'music, concerts and live band',
        event_description: 'porem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event3,
        event_state: 'ogun',
        venue_name: 'fela shrine',
        venue_address: 'adeleke street, ikeja',
        latitude: '6.601838',
        longitude: '3.3514864',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: '',
        artist_statue: 'inactive'
    },
    {
        id: 4,
        event_id: 'ann26043',
        event_name: 'annual nigeria tech summit',
        event_category: 'event-five',
        category_name: 'business and education',
        event_description: 'korem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event4,
        event_state: 'osun',
        venue_name: 'eko hotels & suites',
        venue_address: 'adetokunbo ademola street lagos',
        latitude: '6.426582799999998',
        longitude: '3.4301132',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: 'active',
        artist_statue: 'inactive'
    },
    {
        id: 5,
        event_id: 'abu16536',
        event_name: 'abuja international education fair',
        event_category: 'event-three',
        category_name: 'parties',
        event_description: 'morem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event5,
        event_state: 'abuja',
        venue_name: 'terra kulture',
        venue_address: 'tiamiyu savage street, lagos',
        latitude: '6.4251323',
        longitude: '3.4268301',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: '',
        artist_statue: 'inactive'
    },             
    {
        id: 6,
        event_id: 'the67490',
        event_name: 'the cabanas new years disco',
        event_category: 'event-seven',
        category_name: 'sports and outdoor',
        event_description: 'uorem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event6,
        event_state: 'oyo',
        venue_name: 'eko hotels & suites',
        venue_address: 'adetokunbo ademola street lagos',
        latitude: '6.426582799999998',
        longitude: '3.4301132',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        ticket_staue: '',
        artist_statue: 'inactive'
    },    
]


export const inVitation = [
    {
      id: 1,
      event_id: 'int91117',
      event_name: 'international global entreprenurship',
      event_category: 'event-four',
      category_name: 'carnivals and humanitarian',
      event_description: 'lorem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
      event_image: images.event1,
      event_state: 'lagos',
      venue_name: 'terra kulture',
      venue_address: 'tiamiyu savage street, lagos',
      latitude: '6.4251323',
      longitude: '3.4268301',
      start_date: 'Dec 28 2021',
      end_date: 'Dec 30 2021',
      start_time: '5:01 am',
      end_time: '5:49 pm',
      invite_id: 'IUTSJEG2'
    },
    {
        id: 2,
        event_id: 'mak27117',
        event_name: 'maker tribe lagos: networking nigh',
        event_category: 'event-five',
        category_name: 'business and education',
        event_description: 'forem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event2,
        event_state: 'lagos',
        venue_name: 'national stadium',
        venue_address: 'lagos ikorodu express road',
        latitude: '6.4969586',
        longitude: '3.3646891',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        invite_id: 'POEUGSVN'
    },
    {
        id: 3,
        event_id: 'ham12263',
        event_name: 'hamilton gardens arts festival',
        event_category: 'event-two',
        category_name: 'music, concerts and live band',
        event_description: 'porem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event3,
        event_state: 'ogun',
        venue_name: 'fela shrine',
        venue_address: 'adeleke street, ikeja',
        latitude: '6.601838',
        longitude: '3.3514864',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        invite_id: 'LWAMNBSD'
    },
    {
        id: 4,
        event_id: 'ann26043',
        event_name: 'annual nigeria tech summit',
        event_category: 'event-five',
        category_name: 'business and education',
        event_description: 'korem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event4,
        event_state: 'osun',
        venue_name: 'eko hotels & suites',
        venue_address: 'adetokunbo ademola street lagos',
        latitude: '6.426582799999998',
        longitude: '3.4301132',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        invite_id: 'POEWYSR'
    },
    {
        id: 5,
        event_id: 'abu16536',
        event_name: 'abuja international education fair',
        event_category: 'event-three',
        category_name: 'parties',
        event_description: 'morem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event5,
        event_state: 'abuja',
        venue_name: 'terra kulture',
        venue_address: 'tiamiyu savage street, lagos',
        latitude: '6.4251323',
        longitude: '3.4268301',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        invite_id: 'XKIPCWOE'
    },
    {
        id: 6,
        event_id: 'meu16536',
        event_name: 'maker tribe lagos: networking nigh',
        event_category: 'event-three',
        category_name: 'parties',
        event_description: 'morem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event5,
        event_state: 'abuja',
        venue_name: 'terra kulture',
        venue_address: 'tiamiyu savage street, lagos',
        latitude: '6.4251323',
        longitude: '3.4268301',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        invite_id: 'XKIPCWOE'
    },
    {
        id: 7,
        event_id: 'mak27117',
        event_name: 'maker tribe lagos: networking nigh',
        event_category: 'event-five',
        category_name: 'business and education',
        event_description: 'forem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event2,
        event_state: 'lagos',
        venue_name: 'national stadium',
        venue_address: 'lagos ikorodu express road',
        latitude: '6.4969586',
        longitude: '3.3646891',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        invite_id: 'POEUGSVN'
    },
    {
        id: 8,
        event_id: 'ham12263',
        event_name: 'hamilton gardens arts festival',
        event_category: 'event-two',
        category_name: 'music, concerts and live band',
        event_description: 'porem ipsum is simply dummy text of the printing and typesetting industry has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book hen an unknown printer took a galley.',
        event_image: images.event3,
        event_state: 'ogun',
        venue_name: 'fela shrine',
        venue_address: 'adeleke street, ikeja',
        latitude: '6.601838',
        longitude: '3.3514864',
        start_date: 'Dec 28 2021',
        end_date: 'Dec 30 2021',
        start_time: '5:01 am',
        end_time: '5:49 pm',
        invite_id: 'LWAMNBSD'
    },
]

*/

export const eventList = [
    {
        id: 1,
        event_category: 'Arts And Theatre',
        category_id: 'event-one',
    },
    {
        id: 2,
        event_category: 'Business, Tech and Education',
        category_id: 'event-two',
    },
    {
        id: 3,
        event_category: 'Food And Drink',
        category_id: 'event-three',
    },    
    {
        id: 4,
        event_category: 'Carnivals And Humanitarian',
        category_id: 'event-four',
    },    
    {
        id: 5,
        event_category: 'Religion',
        category_id: 'event-five',        
    },
    {
        id: 6,
        event_category: 'Music, Concerts and Live Band',
        category_id: 'event-six',
    },    
    {
        id: 7,
        event_category: 'Parties',
        category_id: 'event-seven',        
    },    
    {
        id: 8,
        event_category: 'Sports And Outdoor',
        category_id: 'event-eight',        
    }
]


export const venueList = [
    {
        id: 1,
        venue_category: 'Adventure',
        category_id: 'venue-one',
    },
    {
        id: 2,
        venue_category: 'Art, Knoweledge and Culture',
        category_id: 'venue-two',
    },
    {
        id: 3,
        venue_category: 'Community, Outdoor and Hall',
        category_id: 'venue-three',
    },    
    {
        id: 4,
        venue_category: 'Family and Travel',
        category_id: 'venue-four',
    },    
    {
        id: 5,
        venue_category: 'Food, Drinks and Nightlife',
        category_id: 'venue-five',
    },    
    {
        id: 6,
        venue_category: 'Natural Wonder and Chill Outs',
        category_id: 'venue-six',
    },    
    {
        id: 7,
        venue_category: 'Sport And Health',
        category_id: 'venue-seven',
    }
]

export const panelList = [
    {
        id: 1,
        panel_url: 'ManageEvent',
        panel_icon: require('../assets/icons/urs-event.png'),
        panel_name: 'Manage Events'
    },
    {
        id: 2,
        panel_url: 'MyTickets',
        panel_icon: require('../assets/icons/urs-ticket.png'),
        panel_name: 'My Tickets'
    },
    {
        id: 3,
        panel_url: 'MyInvite',
        panel_icon: require('../assets/icons/urs-invite.png'),
        panel_name: 'My Invite'
    },
    {
        id: 4,
        panel_url: 'Bookmark',
        panel_icon: require('../assets/icons/urs-bmark.png'),
        panel_name: 'Bookmark'
    },
    {
        id: 5,
        panel_url: 'Settings',
        panel_icon: require('../assets/icons/urs-cog.png'),
        panel_name: 'Settings'
    }          
]

export const vendorList = [
    {
        id: 1,
        panel_url: 'MyTickets',
        panel_icon: require('../assets/icons/urs-ticket.png'),
        panel_name: 'My Tickets'
    },
    {
        id: 2,
        panel_url: 'MyInvite',
        panel_icon: require('../assets/icons/urs-invite.png'),
        panel_name: 'My Invite'
    },
    {
        id: 3,
        panel_url: 'Bookmark',
        panel_icon: require('../assets/icons/urs-bmark.png'),
        panel_name: 'Bookmark'
    },
    {
        id: 4,
        panel_url: 'Settings',
        panel_icon: require('../assets/icons/urs-cog.png'),
        panel_name: 'Settings'
    }           
]


