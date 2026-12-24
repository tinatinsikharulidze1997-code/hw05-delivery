## Terminal Output

Your order is 42 GEL and delivery for 6 km costs 6 GEL. Total to pay: 48 GEL.

## Test Cases

1. **წევრი (Member):** `orderTotal = 25`, `distanceKm = 8`, `isMember = true`
   - შედეგი: `Your order is 25 GEL with free delivery. Total to pay: 25 GEL.`
2. **დიდი შეკვეთა (Large order):** `orderTotal = 60`, `distanceKm = 10`, `isMember = false`
   - შედეგი: `Your order is 60 GEL with free delivery. Total to pay: 60 GEL.`
3. **პატარა შეკვეთა შორს (Small order far away):** `orderTotal = 42`, `distanceKm = 6`, `isMember = false`
   - შედეგი: `Your order is 42 GEL and delivery for 6 km costs 6 GEL. Total to pay: 48 GEL.`

## Error Encountered

- **შეცდომა:** `ReferenceError: distance is not defined`
- **როგორ გამოვასწორე:** ცვლადს თავში `distanceKm` დავარქვი, გამოთვლაში კი შეცდომით `distance` მეწერა. სახელი შევუსწორე `distanceKm`-ზე და პროგრამა გამართულად გაეშვა.
