/* The house we booked: shown on the "We got the house" page and its details sheet. From the Airbnb reservation (HM9XWK4F5M). */
(function () {
  const P = id => 'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTQ0NjA5NTA2NDExODk4ODgyNA==/original/' + id + '.jpeg';
  const PH = id => 'https://a0.muscache.com/im/pictures/prohost-api/Hosting-1446095064118988824/original/' + id + '.jpeg';
  window.TRIP_HOME = {
    title: 'Massive 8BR Home in Hayward',
    address: '1089 D Street, Hayward, CA 94541',
    mapsQuery: '1089 D Street, Hayward, CA 94541',
    lat: 37.6716, lng: -122.0792,
    listing: 'https://www.airbnb.com/rooms/1446095064118988824',
    host: 'Russell',
    checkIn: { day: 'Thu, July 22', time: '4:00 PM' },
    checkOut: { day: 'Sun, July 25', time: '10:00 AM' },
    stats: [['8', 'bedrooms'], ['11', 'beds'], ['7.5', 'baths'], ['AC', 'central air']],
    photos: [
      PH('a8457c24-f1f1-4409-9310-af2678e90441'),
      ...['606e4c67-4a0c-4250-a257-24b89c21a32f', 'f62856c7-8726-468a-9cdd-4a26f43d7ddd', 'af87f099-532d-4c73-99c0-5384c60c3e7e', '16010c5c-2f1b-4ec1-be8a-d90fd624ab28',
        'e8b1f29d-ca18-4d57-a483-327847688f01', 'b83cd37a-5574-407b-b5f9-d744657e3326', '327e19aa-b1a6-4931-8205-395f96f10840', 'c673efce-9430-4d53-9d20-8e09b908cb20',
        'a7a2cb2e-5f18-4674-829e-3b50f7bc6be0', 'd164ab38-4102-4d2b-9853-891c159d1ac0', '8d0ad64a-ae50-440d-9421-96d20e60a0b4', '4fe00900-0a0c-4888-95c1-485c677555fa',
        'f0f4b063-45f7-474c-8b85-5fb5ddbd3fdb', 'f0543afa-c2e1-4016-88a2-5428d3a74a08', 'c103f4c6-0687-40c4-a405-d2bd47d5c11a', '010c7979-48dd-43c4-a967-620c95f0f672',
        '6e467036-c29d-4d1f-9c1c-d9bb48d9c69b', 'b02eb4b4-de38-4998-9f26-ab687e8521e6', '8f0c3b30-375a-4411-b391-5c1fc6d472d0', '71adf960-e9f0-468a-94b2-bc0e9d74487b',
        '54013ff2-46b4-46eb-aefb-21e273049d17', 'ca9d440c-e3da-4fb8-b42e-62bb6179af5d', 'e0cb6546-2ce1-44c0-87a1-6e56686b6db8', '8f000d19-7cce-471f-863c-5c06d78e0014',
        '15d22ec3-1468-4a3c-8c93-819f1408cfad', '6dd4b6f2-136e-4700-9c79-31f17dc8eda5', '8fb4e30c-03dd-4320-9c05-e0f40c0731d2', 'a0a0170c-9232-4aaf-a9e4-d2179708f6c7',
        'f892cc94-d278-4aad-a3f2-14b7a2be65e6', 'b0817a05-ba88-4502-a3ff-4643dfbb57f9', '9b7319f7-c6da-4066-85df-1867bd79b8d9', 'b14da8ac-ae42-43cf-871d-7a8e0c44d14a',
        '92471f05-7e5b-4c8e-9c99-87d6e3d6ecc9', '03f92e35-391c-49a1-abab-4772512e86ff', 'd964454d-237b-46ee-bf21-9b8ac6bbe485', 'fb3f0198-f2d7-4074-9b1e-1bfc192ffb8a',
        'fb08464a-d187-440f-9161-62573ffc6e40', 'd1d41391-7b66-43f6-ba56-c34499833780', 'dfe9988c-651a-46ed-b4fa-24ddae4640ea', '930e2a2f-1ab1-4110-a383-7b899c6045b7',
        'd19e739f-5a4c-4b9f-8718-522221beb601', '3bc7ce89-1042-41c3-a214-d907bf665e9d', 'c26a7233-04f1-464e-b2f7-db87325e3667', 'c5c259c4-0994-4d5c-845c-39d9f804af0b',
        'cd9d39d3-8df7-484e-8197-5de0714a2201', '298e967a-d3ee-4fe8-acee-dc884a7cf899', 'd1d5dfc7-51fa-4842-a6f4-ef13ad6081fa', 'd002c34d-caf2-454f-912b-d9b2f3d44ce6',
        'e278da44-2542-45e3-a41c-0e2707d5424c', '2c878a30-d40b-4cb4-a982-b30c818acd5e', '0a12c827-8ccf-4663-9857-39c5f3699a55', '999126d8-88ff-4782-8024-c86ed4c6c4bc',
        'a0afe932-ded3-4fa8-a996-cfdbe71dc59c', 'e1dc32b2-631f-4315-9a58-69d7c8a25441', 'ba202dc9-9038-4065-b4f1-2402b0387a9d', '00e2fc4a-2aa1-491c-8408-9f64775e27e9'].map(P),
      PH('619d99e1-bdc6-468f-ae86-d06851183565'),
      ...['49a8dc96-410e-4ef9-9f6e-5e15bc02e19b', '25bed1bf-52be-46e5-a183-e2d9808940d2', '23eb5c84-dc7d-461c-a5c0-f923f88929aa', 'f1291212-ffe7-41af-ad37-6735ce68d869'].map(P)
    ],
    /* details sheet, most important first */
    sections: [
      { title: 'Know before you go', items: [
        ['Address', '1089 D Street, Hayward, CA 94541'],
        ['Check-in', 'Thursday, July 22 at 4:00 PM'],
        ['Checkout', 'Sunday, July 25 at 10:00 AM. Late checkout may be possible if the host approves ($35 per hour).'],
        ['Getting in', 'The host, Russell, sends check-in instructions before the trip. Vivian or Shellena will pass them along.'],
        ['Parking', 'Free garage parking. Park in the driveway when you can, not in front of the neighbors’ houses.']
      ] },
      { title: 'Getting around', items: [
        ['BART', 'Hayward BART is about a 12-minute walk (half a mile). Tap “BART to the city” below for the route.'],
        ['Downtown SF', 'Direct Green line, about 32 minutes to Embarcadero. About $5 each way.'],
        ['Oakland airport (OAK)', 'About 15–20 minutes by car.'],
        ['SFO', 'About 30–40 minutes by car over the San Mateo Bridge, longer in traffic.']
      ] },
      { title: 'House rules', note: 'These come straight from the host. Breaking them can cost money or get the stay cancelled.', items: [
        ['No parties or events', 'The host will cancel the stay with no refund and may call the police.'],
        ['Quiet hours', '10:00 PM to 7:00 AM. No loud music.'],
        ['No smoking or vaping inside', '$500 fine. The fire alarm calls the fire department on its own, and any fees from that are on us.'],
        ['No visitors', 'Only registered guests may stay or visit unless the host says yes.'],
        ['No drugs', 'Including weed.'],
        ['Pets', 'One pet max, and tell the host first. $60 cleaning fee, $100 extra if not told ahead, $500+ for any damage.'],
        ['No commercial photos or filming', 'Family photos are fine.']
      ] },
      { title: 'Where we sleep', items: [
        ['Bedroom 1', '1 king bed'], ['Bedroom 2', '1 queen bed'], ['Bedroom 3', '2 single beds'], ['Bedroom 4', '2 single beds'],
        ['Bedroom 5', '1 king bed'], ['Bedroom 6', '1 queen bed'], ['Bedroom 7', '2 single beds'], ['Bedroom 8', '1 queen bed']
      ] },
      { title: 'What the house has', chips: ['Central AC', 'Full kitchen', 'Wifi', 'Washer & dryer', 'Free garage parking', 'Fenced backyard', 'Outdoor furniture', 'TV', 'Workspace', 'Exterior security cameras'] },
      { title: 'The neighborhood', items: [
        ['Parks', 'Portuguese Centennial Park is a short walk. Newman Park is about 10 minutes on foot.'],
        ['The house', 'Newly built, two stories, modern finishes. Rated 4.75 on Airbnb.']
      ] },
      { title: 'If plans change', items: [
        ['Cancellation', 'Free cancellation before 4:00 PM on June 22. Partial refund before 4:00 PM on July 15.'],
        ['Host', 'Russell. Vivian or Shellena can reach him through Airbnb if anything comes up.']
      ] }
    ]
  };
})();
