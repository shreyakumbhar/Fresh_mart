import React from 'react'

const DashboardHome = () => {
    const card_deatils = [
        {
          header: "Earnings",
          icon_name: "#bi bi-currency-dollar",
          earnings: "$93,438.78",
          label: "Monthly revenue",
        },
        {
          header: "Orders",
          icon_name: "bi bi-cart",
          earnings: "42,339",
          label: "35+New Sales",
        },
        {
          header: "Customer",
          icon_name: "bi bi-people-fill",
          earnings: "39,354",
          label: "30+new in 2 days",
        },
      ];
  return (
    <>
          <div class="p-4 flex-grow-1">
          <div className="d-flex justify-content-between">
            <input
              type="text"
              class="form-control"
              placeholder="Search"
              aria-label="Search"
              style={{ width: "300px" }}
            />
            <div className="d-flex">
              <i class="bi bi-bell"></i>
              <img
                src="Images/profile.png"
                alt=""
                width={40}
                height={40}
                style={{ borderRadius: "50px" }}
              />
            </div>
          </div>
          <div className="my-4" style={{ position: "relative" }}>
            <img
              src="Images/dashboard.png"
              class="d-block w-100"
              alt="First Image"
              style={{ height: "40vh" }}
            />
            <div className="img_box">
              <h4 className="text-dark display-5 fw-bold mt-2">
                Welcome back! FreshCart
              </h4>
              <p style={{ fontSize: "16px" }}>
                FreshCart is simple & clean design for developer and designer.
              </p>
              <button
                type="button"
                class="btn btn-dark px-4 mx-2 d-flex text-light justify-content-around"
                style={{
                  width: "150px",
                  backgroundColor: "#099309",
                  border: "none",
                }}
              >
                Create Product
              </button>
            </div>
          </div>

          <div className="my-4 d-flex justify-content-between">
            {card_deatils.map((val, index) => {
              return (
                <div className="card">
                  <div className="d-flex justify-content-between">
                    <h5>{val.header}</h5>

                    <i
                      class={val.icon_name}
                      style={{
                        height: "40px",
                        width: "40px",
                        backgroundColor: "#CCE1FE",
                        padding: "10px",
                        borderRadius: "50px",
                      }}
                    ></i>
                  </div>
                  <h1 style={{ fontWeight: "600" }}>{val.earnings}</h1>
                  <p>{val.label}</p>
                </div>
              );
            })}
          </div>
          <div className="my-4 d-flex">
            <div className=" w-50 p-4">
              <h5>Sales Overview</h5>
              <div>
                <div className="d-flex justify-content-between ">
                  <p>Total Profit</p>
                  <p>$1,619(8.6%)</p>
                </div>
                <div
                  class="progress"
                  role="progressbar"
                  style={{ height: "10px" }}
                  aria-label="Success example"
                  aria-valuenow="25"
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  <div
                    class="progress-bar text-bg-success"
                    style={{ width: "8.6%" }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="d-flex justify-content-between ">
                  <p>Total Income</p>
                  <p>$3,571(86.4%)</p>
                </div>
                <div
                  class="progress"
                  role="progressbar"
                  style={{ height: "10px" }}
                  aria-label="Success example"
                  aria-valuenow="25"
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  <div
                    class="progress-bar text-bg-primary"
                    style={{ width: "86.4%" }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="d-flex justify-content-between ">
                  <p>Total Expenses</p>
                  <p>$3,430(74.5%)</p>
                </div>
                <div
                  class="progress"
                  role="progressbar"
                  style={{ height: "10px" }}
                  aria-label="Success example"
                  aria-valuenow="25"
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  <div
                    class="progress-bar text-bg-danger"
                    style={{ width: "74.5%" }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="w-50 p-4">
               
                    
          <div className="d-flex m-4 gx-4">
          <i class="bi bi-bell" style={{fontSize: "40px",color:"#FFC107"}}></i>
          <div className=" mx-2">
            <h5>Start your day with New Notification.</h5>
            <p>You have 2 new notification</p>
          </div>
          </div>
          <div className="d-flex m-4">
          <i class="bi bi-lightbulb" style={{fontSize: "40px",color:"#198754"}}></i>
          <div className="mx-2">
            <h5>Start your day with New Notification.</h5>
            <p>You have 2 new notification</p>
          </div>
          </div>

                  
            </div>
          </div>
          <div className="m-4">
          <h5>Sales Overview</h5>
                    <table class="table">
  <thead>
    <tr>
      <th scope="col">Order Number</th>
      <th scope="col">Product Name</th>
      <th scope="col">Order Date</th>
      <th scope="col">	Price</th>
      <th scope="col">	Price</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">#FC0005</th>
      <td>Haldiram's Sev Bhujia</td>
      <td>	28 March 2023</td>
      <td>@	$18.00</td>
      <td>
        <span style={{backgroundColor:"#CEEFCE",padding:"5px",borderRadius:"10px"}}>shipped</span>
      </td>
    </tr>
    <tr>
      <th scope="row">#FC0005</th>
      <td>Haldiram's Sev Bhujia</td>
      <td>	28 March 2023</td>
      <td>@	$18.00</td>
      <td>
        <span style={{backgroundColor:"#FFF3CD",padding:"5px",borderRadius:"10px"}}>pending</span>
      </td>
    </tr>
    <tr>
      <th scope="row">#FC0005</th>
      <td>Haldiram's Sev Bhujia</td>
      <td>	28 March 2023</td>
      <td>@	$18.00</td>
      <td>
        <span style={{backgroundColor:"#F8D6D0",padding:"5px",borderRadius:"10px"}}>cancel</span>
      </td>
    </tr>
    <tr>
      <th scope="row">#FC0005</th>
      <td>Haldiram's Sev Bhujia</td>
      <td>	28 March 2023</td>
      <td>@	$18.00</td>
      <td>
        <span style={{backgroundColor:"#FFF3CD",padding:"5px",borderRadius:"10px"}}>pending</span>
      </td>
    </tr>
    <tr>
      <th scope="row">#FC0005</th>
      <td>Haldiram's Sev Bhujia</td>
      <td>	28 March 2023</td>
      <td>@	$18.00</td>
      <td>
        <span style={{backgroundColor:"#CCE1FE",padding:"5px",borderRadius:"10px"}}>processing</span>
      </td>
    </tr>
 
  
  </tbody>
</table>
          </div>
        </div>
    </>
  )
}

export default DashboardHome
