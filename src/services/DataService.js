import http from "../http-common";


class DataService {
  
 
  AddDonation(data){
    return http.post("/donation",data);
  }

  
  CampaignList(){
    return http.get(`/campaign`);
  }
  SingleCampaign(id){
    return http.get (`/campaign/${id}`);
  }
}

export default new DataService();