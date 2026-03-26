import cvData from "./cv_data";

const profileData = cvData.map((item) => ({
    id: item.id,
    personName: item.personName,
    image: item.image,
    positions: item.positions.slice(0, 2),
    about: item.about.slice(0, 2),
    interests: item.interests.slice(0, 3),
    isLiked: false,
}));

export default profileData;
