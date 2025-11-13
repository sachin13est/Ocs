for (var i = 1; i < product.length; i++) {
    document.getElementById("select1").innerHTML += `
    <option value="${i}">${product[i].title}</option>
    `;
    document.getElementById("select2").innerHTML += `
    <option value="${i}">${product[i].title}</option>
    `;
}

function item1(a) {
    var select2 = document.getElementById("select2").value;
    if (a != select2) {
        document.getElementById("img1").src = product[a].image
        document.getElementById("price1").innerHTML = "Ind" + product[a].price
         document.getElementById("brand1").innerHTML = product[a].brand
        document.getElementById("desc1").innerHTML = product[a].description
        document.getElementById("display1").innerHTML = product[a].Display
         document.getElementById("pre1").innerHTML = product[a].Processor
          document.getElementById("ram1").innerHTML = product[a].RAM
           document.getElementById("st1").innerHTML = product[a].Storage
            document.getElementById("rc1").innerHTML = product[a].RearCamera
             document.getElementById("fc1").innerHTML = product[a].FrontCamera
              document.getElementById("battery1").innerHTML = product[a].Battery
               document.getElementById("os1").innerHTML = product[a].OS
                document.getElementById("wt1").innerHTML = product[a].Weight
                 document.getElementById("cn1").innerHTML = product[a].Connectivity
                  document.getElementById("af1").innerHTML = product[a].AdditionalFeatures

    } else {
        document.getElementById("select1").selectedIndex = 0;
        document.getElementById("img1").src = product[0].image
        document.getElementById("price1").innerHTML = ""
        document.getElementById("brand1").innerHTML = ""
        document.getElementById("desc1").innerHTML = ""
        document.getElementById("display1").innerHTML = ""
           document.getElementById("pre1").innerHTML = ""
            document.getElementById("ram1").innerHTML = ""
             document.getElementById("st1").innerHTML = ""
              document.getElementById("rc1").innerHTML = ""
                document.getElementById("fc1").innerHTML = ""
                 document.getElementById("battery1").innerHTML = ""
                 document.getElementById("os1").innerHTML = ""
                  document.getElementById("wt1").innerHTML = ""
                  document.getElementById("cn1").innerHTML = ""
                    document.getElementById("cn1").innerHTML = ""
                    document.getElementById("af1").innerHTML = ""



    }
}

function item2(a) {
    var select1 = document.getElementById("select1").value;
    if (a != select1) {
        document.getElementById("img2").src = product[a].image
        document.getElementById("price2").innerHTML = "Ind" + product[a].price
        document.getElementById("brand2").innerHTML = product[a].brand
        document.getElementById("desc2").innerHTML = product[a].description
        document.getElementById("display2").innerHTML = product[a].Display
         document.getElementById("pre2").innerHTML = product[a].Processor
          document.getElementById("ram2").innerHTML = product[a].RAM
           document.getElementById("st2").innerHTML = product[a].Storage
            document.getElementById("rc2").innerHTML = product[a].RearCamera
             document.getElementById("fc2").innerHTML = product[a].FrontCamera
              document.getElementById("battery2").innerHTML = product[a].Battery
               document.getElementById("os2").innerHTML = product[a].OS
                document.getElementById("wt2").innerHTML = product[a].Weight
                 document.getElementById("cn2").innerHTML = product[a].Connectivity
                  document.getElementById("af2").innerHTML = product[a].AdditionalFeatures




    } else {
        document.getElementById("select2").selectedIndex = 0;
        document.getElementById("img2").src = product[0].image
        document.getElementById("price2").innerHTML = ""
        document.getElementById("brand2").innerHTML = ""
        document.getElementById("desc2").innerHTML = ""
        document.getElementById("display2").innerHTML = ""
         document.getElementById("pre2").innerHTML = ""
            document.getElementById("ram2").innerHTML = ""
             document.getElementById("st2").innerHTML = ""
              document.getElementById("rc2").innerHTML = ""
                document.getElementById("fc2").innerHTML = ""
                 document.getElementById("battery2").innerHTML = ""
                 document.getElementById("os2").innerHTML = ""
                  document.getElementById("wt2").innerHTML = ""
                  document.getElementById("cn2").innerHTML = ""
                    document.getElementById("cn2").innerHTML = ""
                    document.getElementById("af2").innerHTML = ""

    }
}