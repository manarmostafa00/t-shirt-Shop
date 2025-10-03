import React from "react";

function About() {
  return (
    <div>
      
<div className="container my-5 text-center">
    <h3 className="fw-bold">About T-Shirt Store</h3>
      <p className="mb-5">Cotton (100%): <br/>
Soft, breathable, and ideal for everyday wear. It absorbs sweat, which makes it perfect for hot climates.
<br/>
Organic Cotton:<br/>
Eco-friendly and grown without harmful chemicals. It feels even softer and is better for sensitive skin.
<br/>
Polyester Blends (Cotton + Polyester):<br/>
Stronger, less likely to shrink, and keeps colors bright even after many washes.
<br/>
Combed Cotton:<br/>
A premium version of cotton, extra smooth, with fewer short fibers, giving the fabric a cleaner finish..
</p>
      <h2 className="text-center mb-4">Cotton T-Shirt Size Guide</h2>
      <p className="text-center">
        Find the right fit for your cotton T-shirt. Sizes may vary slightly by brand.
      </p>

      <div className="table-responsive">
        <table className="table table-bordered text-center align-middle">
          <thead className="table-dark">
            <tr>
              <th>Size</th>
              <th>Chest (cm)</th>
              <th>Chest (inches)</th>
              <th>Length (cm)</th>
              <th>Length (inches)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>S</td>
              <td>48–51</td>
              <td>19–20</td>
              <td>68–70</td>
              <td>27–27.5</td>
            </tr>
            <tr>
              <td>M</td>
              <td>52–55</td>
              <td>20.5–21.5</td>
              <td>70–72</td>
              <td>27.5–28.5</td>
            </tr>
            <tr>
              <td>L</td>
              <td>56–59</td>
              <td>22–23</td>
              <td>72–74</td>
              <td>28.5–29</td>
            </tr>
            <tr>
              <td>XL</td>
              <td>60–63</td>
              <td>23.5–24.5</td>
              <td>74–76</td>
              <td>29–30</td>
            </tr>
            <tr>
              <td>XXL</td>
              <td>64–67</td>
              <td>25–26.5</td>
              <td>76–78</td>
              <td>30–31</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-4 d-flex">
        <div>
          <h5>How to Measure:</h5>
          <ul>
          <li><strong>Chest:</strong> Measure around the fullest part of your chest (under the armpits).</li>
          <li><strong>Length:</strong> Measure from the highest point of your shoulder down to the hem.</li>
          <li>For a looser fit → go one size up.</li>
          <li>Cotton T-shirts may shrink 3–5% after the first wash.</li>
          </ul>
        </div>
        <div>
            <img className="img-fluid w-75 h-100" src="/images/size.jpg" alt="size photo" />
        </div>
      </div>
    </div>
    
    </div>
  );
}

export default About;
