<template>
     <!-- bradcam_area_start  -->
    <div class="bradcam_area breadcam_bg overlay d-flex align-items-center justify-content-center">
        <div class="container">
            <div class="row">
                <div class="col-xl-12">
                    <div class="bradcam_text text-center">
                        <h3>Donate Now</h3>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- bradcam_area_end  -->

    <!-- ================ contact section start ================= -->
    <div class="container mt-5">
    <form id="donationForm" @submit.prevent="saveDonation">
      <div class="row">
        <!-- Donor Info -->
        <div class="col-md-6 mb-3">
          <label for="donor_name" class="form-label">Donor Name</label>
          <input type="text" id="donor_name" v-model="formData.name" class="form-control" required>
        </div>
        <div class="col-md-6 mb-3">
          <label for="email" class="form-label">Email</label>
          <input type="email" id="email" v-model="formData.email" class="form-control" required>
        </div>

        <div class="col-md-6 mb-3">
          <label for="phone" class="form-label">Phone</label>
          <input type="text" id="phone" v-model="formData.phone" class="form-control" required>
        </div>

        <div class="col-md-6 mb-3">
          <label for="type" class="form-label">Donor Type</label>
          <select id="type" class="form-control" v-model="formData.type" required>
            <option value="">Select Type</option>
            <option value="individual">Individual</option>
            <option value="organization">Organization</option>
          </select>
        </div>

        <div class="col-md-4 mb-3">
          <label for="amount" class="form-label">Amount</label>
          <input type="number" id="amount" v-model="formData.amount" class="form-control" required>
        </div>

        <div class="col-md-4 mb-3">
          <label for="currency" class="form-label">Currency</label>
          <select id="currency" class="form-control" v-model="formData.currency" required>
            <option value="">Select Currency</option>
            <option value="USD">USD</option>
            <option value="BDT">BDT</option>
            <option value="EUR">EUR</option>
          </select>
        </div>

        <div class="col-md-4 mb-3">
          <label for="method" class="form-label">Payment Method</label>
          <select id="method" class="form-control" v-model="formData.method" required>
            <option value="">Select Method</option>
            <option value="card">Credit/Debit Card</option>
            <option value="bank">Bank Transfer</option>
            <option value="mobile">Mobile Banking</option>
            <option value="cash">Cash</option>
          </select>
        </div>

        <div class="col-md-4 mb-3">
          <label for="transaction_id" class="form-label">Transaction ID</label>
          <input type="text" id="transaction_id" v-model="formData.transaction_id" class="form-control" required>
        </div>
      </div>

      <button type="submit" @click="saveDonation" class="btn btn-primary">Submit Donation</button>
    </form>
  </div>
    <!-- ================ contact section end ================= -->
</template>
<script>
  import DataService from "../services/DataService";
export default {
    name:'Donation',
    data(){
        return{
            formData:{
                name:'',
                email:'',
                phone:'',
                type:'',
                amount:null,
                currency:'',
                method:'',
                transaction_id:'',
                campaign_id:this.$route.params.id
            }
        }
    },
    methods:{
        saveDonation(){
            console.log("Submitting donation:",this.formData);
            DataService.AddDonation(this.formData)
            .then(response=>{
                console.log("Donation saved successfully:",response.data);
                alert("Thank you for your donation!");
                this.$router.push('/');
            })
            .catch(error=>{
                console.error("Error saving donation:",error);
                alert("There was an error processing your donation. Please try again.");
            });
        }
    }
}
</script>