export const SelectTravelesList =[
    {
        id:1,
        title: 'Just Me',
        desc : 'A solo traveles in exploration',
        icon: '👤',
        people: 1
    },
    {
        id:2,
        title: 'A couple',
        desc : 'Two traveles in exploration',
        icon: '👫',
        people: 2
    },
    {
        id:3,
        title: 'Family',
        desc : 'A group of traveles in exploration',
        icon: '🏠',
        people: '3 to 5 people'
    },
    {
        id:4,
        title: 'Friends',
        desc : 'A bunch of traveles in exploration',
        icon: '🎉',
        people: '5+ people'
    }
]

export const BudgetOptionList =[
    {
        id:1,
        title: 'Cheap',
        desc: 'Stay conscious of costs',
        icon: '💸',
    },
    {
        id:2,
        title: 'moderate',
        desc: 'keep cost on the average side',
        icon: '🛵',
    },
    {
        id:3,
        title: 'Luxury',
        desc: 'Enjoy the finer things in life',
        icon: '💎',
    }
]

export const AI_PROMPT =`Generate Travel Plan for Location: {location}, for {noOfDays} for {travelers} with a {budget} budget , Give me a Hotel option list with HotelName , Hotel address , Price, hotel image url , geo coordinates, rating , descriptions and suggest itinerary with placeName, Place Details, Place Image Url , Geo Coordinates, ticket pricing , Time to travel each of the location with each day plan with best time to visit in JSON format`