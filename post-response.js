// Post-Response Script - Expected vs Actual Response Karşılaştırması

// Expected vs Actual Response karşılaştırması
pm.test("Response matches expected structure", function () {
    const actualResponse = pm.response.json();
    const expectedResponse = JSON.parse(pm.environment.get("savedResponseBody"));
    
    // Response'un object olduğunu kontrol et
    pm.expect(actualResponse).to.be.an("object");
    
    // Gerekli alanları kontrol et
    pm.expect(actualResponse).to.have.property("id");
    pm.expect(actualResponse).to.have.property("name");
    pm.expect(actualResponse).to.have.property("email");
    pm.expect(actualResponse).to.have.property("created_at");
    pm.expect(actualResponse).to.have.property("updated_at");
    
    // ID formatını kontrol et (MongoDB ObjectId format)
    pm.expect(actualResponse.id).to.match(/^[0-9a-fA-F]{24}$/);
    
    // Name ve email'in string olduğunu kontrol et
    pm.expect(actualResponse.name).to.be.a("string");
    pm.expect(actualResponse.email).to.be.a("string");
    pm.expect(actualResponse.email).to.include("@");
    
    // Name ve email değerlerini kontrol et
    pm.expect(actualResponse.name).to.eql(expectedResponse.name);
    pm.expect(actualResponse.email).to.eql(expectedResponse.email);
    
    console.log("✅ Response structure validation passed");
    console.log("Actual response:", JSON.stringify(actualResponse, null, 2));
    console.log("Expected structure:", JSON.stringify(expectedResponse, null, 2));
    
    // Teacher ID'yi environment'a kaydet (diğer request'ler için)
    pm.environment.set("teacher_id", actualResponse.id);
});

// Response status kontrolü
pm.test("Status code is 201 (Created)", function () {
    pm.response.to.have.status(201);
});

// Response time kontrolü
pm.test("Response time is less than 5000ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(5000);
});

// Content-Type kontrolü
pm.test("Content-Type is JSON", function () {
    pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});

// Response body'yi environment'a kaydet (debug için)
pm.environment.set("actualResponseBody", JSON.stringify(pm.response.json(), null, 2));

console.log("✅ Request completed:", pm.info.requestName);
console.log("📊 Response status:", pm.response.status);
console.log("⏱️ Response time:", pm.response.responseTime + "ms");
