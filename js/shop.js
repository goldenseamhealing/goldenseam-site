const PRODUCTS = {"lx-01":{"sku":"lx-01","title":"The Room She Never Left","price":6.99,"cover":"covers/the-house-relic.jpg?v=20261224b","vol":"Book 01","format":"ebook","author":"Hannah Miller","pages":218,"lulu_url":"https://www.lulu.com/shop/hannah-miller/the-room-she-never-left/paperback/product-w4nwyd7.html"},"lx-01-pb":{"sku":"lx-01-pb","title":"The Room She Never Left","price":18.99,"cover":"covers/the-house-relic.jpg?v=20261224b","vol":"Book 01","format":"paperback","author":"Hannah Miller","pages":218,"lulu_url":"https://www.lulu.com/shop/hannah-miller/the-room-she-never-left/paperback/product-w4nwyd7.html"},"lx-01-hc":{"sku":"lx-01-hc","title":"The Room She Never Left","price":31.99,"cover":"covers/the-house-relic.jpg?v=20261224b","vol":"Book 01","format":"hardcover"},"lx-02":{"sku":"lx-02","title":"Quiet Fever","price":12.99,"cover":"covers/the-house-quiet.jpg?v=20261224b","vol":"Book 02","format":"ebook","author":"Claire Donovan","pages":216,"lulu_url":"https://www.lulu.com/shop/claire-donovan/quiet-fever/paperback/product-q6mwgq2.html"},"lx-02-pb":{"sku":"lx-02-pb","title":"Quiet Fever","price":18.99,"cover":"covers/the-house-quiet.jpg?v=20261224b","vol":"Book 02","format":"paperback","author":"Claire Donovan","pages":216,"lulu_url":"https://www.lulu.com/shop/claire-donovan/quiet-fever/paperback/product-q6mwgq2.html"},"lx-02-hc":{"sku":"lx-02-hc","title":"Quiet Fever","price":31.99,"cover":"covers/the-house-quiet.jpg?v=20261224b","vol":"Book 02","format":"hardcover"},"lx-03":{"sku":"lx-03","title":"Prayers on Her Skin","price":12.99,"cover":"covers/the-house-litany.jpg?v=20261224b","vol":"Book 03","format":"ebook","author":"Rachel Bennett","pages":222,"lulu_url":"https://www.lulu.com/shop/rachel-bennett/prayers-on-her-skin/paperback/product-je46d82.html"},"lx-03-pb":{"sku":"lx-03-pb","title":"Prayers on Her Skin","price":18.99,"cover":"covers/the-house-litany.jpg?v=20261224b","vol":"Book 03","format":"paperback","author":"Rachel Bennett","pages":222,"lulu_url":"https://www.lulu.com/shop/rachel-bennett/prayers-on-her-skin/paperback/product-je46d82.html"},"lx-03-hc":{"sku":"lx-03-hc","title":"Prayers on Her Skin","price":31.99,"cover":"covers/the-house-litany.jpg?v=20261224b","vol":"Book 03","format":"hardcover"},"lx-04":{"sku":"lx-04","title":"The Third Altar","price":12.99,"cover":"covers/the-house-altars.jpg?v=20261224b","vol":"Book 04","format":"ebook","author":"Sarah Callahan","pages":218,"lulu_url":"https://www.lulu.com/shop/sarah-callahan/the-third-altar/paperback/product-657w9ew.html"},"lx-04-pb":{"sku":"lx-04-pb","title":"The Third Altar","price":18.99,"cover":"covers/the-house-altars.jpg?v=20261224b","vol":"Book 04","format":"paperback","author":"Sarah Callahan","pages":218,"lulu_url":"https://www.lulu.com/shop/sarah-callahan/the-third-altar/paperback/product-657w9ew.html"},"lx-04-hc":{"sku":"lx-04-hc","title":"The Third Altar","price":31.99,"cover":"covers/the-house-altars.jpg?v=20261224b","vol":"Book 04","format":"hardcover"},"lx-05":{"sku":"lx-05","title":"The Ones Who Stayed Until Dawn","price":12.99,"cover":"covers/the-house-after.jpg?v=20261224b","vol":"Book 05","format":"ebook","author":"Lauren Gallagher","pages":218,"lulu_url":"https://www.lulu.com/shop/lauren-gallagher/the-ones-who-stayed-until-dawn/paperback/product-2my8r7z.html"},"lx-05-pb":{"sku":"lx-05-pb","title":"The Ones Who Stayed Until Dawn","price":18.99,"cover":"covers/the-house-after.jpg?v=20261224b","vol":"Book 05","format":"paperback","author":"Lauren Gallagher","pages":218,"lulu_url":"https://www.lulu.com/shop/lauren-gallagher/the-ones-who-stayed-until-dawn/paperback/product-2my8r7z.html"},"lx-05-hc":{"sku":"lx-05-hc","title":"The Ones Who Stayed Until Dawn","price":31.99,"cover":"covers/the-house-after.jpg?v=20261224b","vol":"Book 05","format":"hardcover"},"lx-06":{"sku":"lx-06","title":"She Named the Night","price":12.99,"cover":"covers/the-house-mercy.jpg?v=20261224b","vol":"Book 06","format":"ebook","author":"Natalie Brooks","pages":218,"lulu_url":"https://www.lulu.com/shop/natalie-brooks/she-named-the-night/paperback/product-p6zw5zm.html"},"lx-06-pb":{"sku":"lx-06-pb","title":"She Named the Night","price":18.99,"cover":"covers/the-house-mercy.jpg?v=20261224b","vol":"Book 06","format":"paperback","author":"Natalie Brooks","pages":218,"lulu_url":"https://www.lulu.com/shop/natalie-brooks/she-named-the-night/paperback/product-p6zw5zm.html"},"lx-06-hc":{"sku":"lx-06-hc","title":"She Named the Night","price":31.99,"cover":"covers/the-house-mercy.jpg?v=20261224b","vol":"Book 06","format":"hardcover"},"lx-07":{"sku":"lx-07","title":"Unburned","price":12.99,"cover":"covers/the-house-ash.jpg?v=20261224b","vol":"Book 07","format":"ebook","author":"Megan Holloway","pages":224,"lulu_url":"https://www.lulu.com/shop/megan-holloway/unburned/paperback/product-2my8r97.html"},"lx-07-pb":{"sku":"lx-07-pb","title":"Unburned","price":18.99,"cover":"covers/the-house-ash.jpg?v=20261224b","vol":"Book 07","format":"paperback","author":"Megan Holloway","pages":224,"lulu_url":"https://www.lulu.com/shop/megan-holloway/unburned/paperback/product-2my8r97.html"},"lx-07-hc":{"sku":"lx-07-hc","title":"Unburned","price":31.99,"cover":"covers/the-house-ash.jpg?v=20261224b","vol":"Book 07","format":"hardcover"},"lx-08":{"sku":"lx-08","title":"The Cliff That Knew Her","price":12.99,"cover":"covers/the-house-threshold.jpg?v=20261224b","vol":"Book 08","format":"ebook","author":"Rebecca Dawson","pages":216,"lulu_url":"https://www.lulu.com/shop/rebecca-dawson/the-cliff-that-knew-her/paperback/product-657w9py.html"},"lx-08-pb":{"sku":"lx-08-pb","title":"The Cliff That Knew Her","price":18.99,"cover":"covers/the-house-threshold.jpg?v=20261224b","vol":"Book 08","format":"paperback","author":"Rebecca Dawson","pages":216,"lulu_url":"https://www.lulu.com/shop/rebecca-dawson/the-cliff-that-knew-her/paperback/product-657w9py.html"},"lx-08-hc":{"sku":"lx-08-hc","title":"The Cliff That Knew Her","price":31.99,"cover":"covers/the-house-threshold.jpg?v=20261224b","vol":"Book 08","format":"hardcover"},"lx-09":{"sku":"lx-09","title":"Still Unsaid","price":12.99,"cover":"covers/the-house-unsaid.jpg?v=20261224b","vol":"Book 09","format":"ebook","author":"Emily Carter","pages":222,"lulu_url":"https://www.lulu.com/shop/emily-carter/still-unsaid/paperback/product-nvy6m4p.html"},"lx-09-pb":{"sku":"lx-09-pb","title":"Still Unsaid","price":18.99,"cover":"covers/the-house-unsaid.jpg?v=20261224b","vol":"Book 09","format":"paperback","author":"Emily Carter","pages":222,"lulu_url":"https://www.lulu.com/shop/emily-carter/still-unsaid/paperback/product-nvy6m4p.html"},"lx-09-hc":{"sku":"lx-09-hc","title":"Still Unsaid","price":31.99,"cover":"covers/the-house-unsaid.jpg?v=20261224b","vol":"Book 09","format":"hardcover"},"lx-10":{"sku":"lx-10","title":"A Verdict in Snow","price":12.99,"cover":"covers/the-house-winter.jpg?v=20261224b","vol":"Book 10","format":"ebook","author":"Julia Whitaker","pages":226,"lulu_url":"https://www.lulu.com/shop/julia-whitaker/a-verdict-in-snow/paperback/product-657w9gy.html"},"lx-10-pb":{"sku":"lx-10-pb","title":"A Verdict in Snow","price":18.99,"cover":"covers/the-house-winter.jpg?v=20261224b","vol":"Book 10","format":"paperback","author":"Julia Whitaker","pages":226,"lulu_url":"https://www.lulu.com/shop/julia-whitaker/a-verdict-in-snow/paperback/product-657w9gy.html"},"lx-10-hc":{"sku":"lx-10-hc","title":"A Verdict in Snow","price":31.99,"cover":"covers/the-house-winter.jpg?v=20261224b","vol":"Book 10","format":"hardcover"},"lx-the-road-departure":{"sku":"lx-the-road-departure","title":"Departure","price":12.99,"cover":"covers/the-road-departure.jpg","vol":"Book 01","format":"ebook"},"lx-the-road-departure-pb":{"sku":"lx-the-road-departure-pb","title":"Departure","price":22.99,"cover":"covers/the-road-departure.jpg","vol":"Book 01","format":"paperback"},"lx-the-road-departure-hc":{"sku":"lx-the-road-departure-hc","title":"Departure","price":31.99,"cover":"covers/the-road-departure.jpg","vol":"Book 01","format":"hardcover"},"lx-the-road-mile-marker":{"sku":"lx-the-road-mile-marker","title":"Mile Marker","price":12.99,"cover":"covers/the-road-mile-marker.jpg","vol":"Book 02","format":"ebook"},"lx-the-road-mile-marker-pb":{"sku":"lx-the-road-mile-marker-pb","title":"Mile Marker","price":22.99,"cover":"covers/the-road-mile-marker.jpg","vol":"Book 02","format":"paperback"},"lx-the-road-mile-marker-hc":{"sku":"lx-the-road-mile-marker-hc","title":"Mile Marker","price":31.99,"cover":"covers/the-road-mile-marker.jpg","vol":"Book 02","format":"hardcover"},"lx-the-road-the-passenger":{"sku":"lx-the-road-the-passenger","title":"The Passenger","price":12.99,"cover":"covers/the-road-the-passenger.jpg","vol":"Book 03","format":"ebook"},"lx-the-road-the-passenger-pb":{"sku":"lx-the-road-the-passenger-pb","title":"The Passenger","price":22.99,"cover":"covers/the-road-the-passenger.jpg","vol":"Book 03","format":"paperback"},"lx-the-road-the-passenger-hc":{"sku":"lx-the-road-the-passenger-hc","title":"The Passenger","price":31.99,"cover":"covers/the-road-the-passenger.jpg","vol":"Book 03","format":"hardcover"},"lx-the-road-borrowed-name":{"sku":"lx-the-road-borrowed-name","title":"Borrowed Name","price":12.99,"cover":"covers/the-road-borrowed-name.jpg","vol":"Book 04","format":"ebook"},"lx-the-road-borrowed-name-pb":{"sku":"lx-the-road-borrowed-name-pb","title":"Borrowed Name","price":22.99,"cover":"covers/the-road-borrowed-name.jpg","vol":"Book 04","format":"paperback"},"lx-the-road-borrowed-name-hc":{"sku":"lx-the-road-borrowed-name-hc","title":"Borrowed Name","price":31.99,"cover":"covers/the-road-borrowed-name.jpg","vol":"Book 04","format":"hardcover"},"lx-the-road-motel-light":{"sku":"lx-the-road-motel-light","title":"Motel Light","price":12.99,"cover":"covers/the-road-motel-light.jpg","vol":"Book 05","format":"ebook"},"lx-the-road-motel-light-pb":{"sku":"lx-the-road-motel-light-pb","title":"Motel Light","price":22.99,"cover":"covers/the-road-motel-light.jpg","vol":"Book 05","format":"paperback"},"lx-the-road-motel-light-hc":{"sku":"lx-the-road-motel-light-hc","title":"Motel Light","price":31.99,"cover":"covers/the-road-motel-light.jpg","vol":"Book 05","format":"hardcover"},"lx-the-road-the-turnoff":{"sku":"lx-the-road-the-turnoff","title":"The Turnoff","price":12.99,"cover":"covers/the-road-the-turnoff.jpg","vol":"Book 06","format":"ebook"},"lx-the-road-the-turnoff-pb":{"sku":"lx-the-road-the-turnoff-pb","title":"The Turnoff","price":22.99,"cover":"covers/the-road-the-turnoff.jpg","vol":"Book 06","format":"paperback"},"lx-the-road-the-turnoff-hc":{"sku":"lx-the-road-the-turnoff-hc","title":"The Turnoff","price":31.99,"cover":"covers/the-road-the-turnoff.jpg","vol":"Book 06","format":"hardcover"},"lx-the-road-second-skin":{"sku":"lx-the-road-second-skin","title":"Second Skin","price":12.99,"cover":"covers/the-road-second-skin.jpg","vol":"Book 07","format":"ebook"},"lx-the-road-second-skin-pb":{"sku":"lx-the-road-second-skin-pb","title":"Second Skin","price":22.99,"cover":"covers/the-road-second-skin.jpg","vol":"Book 07","format":"paperback"},"lx-the-road-second-skin-hc":{"sku":"lx-the-road-second-skin-hc","title":"Second Skin","price":31.99,"cover":"covers/the-road-second-skin.jpg","vol":"Book 07","format":"hardcover"},"lx-the-road-nowhere-famous":{"sku":"lx-the-road-nowhere-famous","title":"Nowhere Famous","price":12.99,"cover":"covers/the-road-nowhere-famous.jpg","vol":"Book 08","format":"ebook"},"lx-the-road-nowhere-famous-pb":{"sku":"lx-the-road-nowhere-famous-pb","title":"Nowhere Famous","price":22.99,"cover":"covers/the-road-nowhere-famous.jpg","vol":"Book 08","format":"paperback"},"lx-the-road-nowhere-famous-hc":{"sku":"lx-the-road-nowhere-famous-hc","title":"Nowhere Famous","price":31.99,"cover":"covers/the-road-nowhere-famous.jpg","vol":"Book 08","format":"hardcover"},"lx-the-road-the-map-she-burned":{"sku":"lx-the-road-the-map-she-burned","title":"The Map She Burned","price":12.99,"cover":"covers/the-road-the-map-she-burned.jpg","vol":"Book 09","format":"ebook"},"lx-the-road-the-map-she-burned-pb":{"sku":"lx-the-road-the-map-she-burned-pb","title":"The Map She Burned","price":22.99,"cover":"covers/the-road-the-map-she-burned.jpg","vol":"Book 09","format":"paperback"},"lx-the-road-the-map-she-burned-hc":{"sku":"lx-the-road-the-map-she-burned-hc","title":"The Map She Burned","price":31.99,"cover":"covers/the-road-the-map-she-burned.jpg","vol":"Book 09","format":"hardcover"},"lx-the-road-arrival":{"sku":"lx-the-road-arrival","title":"Arrival","price":12.99,"cover":"covers/the-road-arrival.jpg","vol":"Book 10","format":"ebook"},"lx-the-road-arrival-pb":{"sku":"lx-the-road-arrival-pb","title":"Arrival","price":22.99,"cover":"covers/the-road-arrival.jpg","vol":"Book 10","format":"paperback"},"lx-the-road-arrival-hc":{"sku":"lx-the-road-arrival-hc","title":"Arrival","price":31.99,"cover":"covers/the-road-arrival.jpg","vol":"Book 10","format":"hardcover"},"lx-the-city-night-window":{"sku":"lx-the-city-night-window","title":"Night Window","price":12.99,"cover":"covers/the-city-night-window.jpg","vol":"Book 01","format":"ebook"},"lx-the-city-night-window-pb":{"sku":"lx-the-city-night-window-pb","title":"Night Window","price":22.99,"cover":"covers/the-city-night-window.jpg","vol":"Book 01","format":"paperback"},"lx-the-city-night-window-hc":{"sku":"lx-the-city-night-window-hc","title":"Night Window","price":31.99,"cover":"covers/the-city-night-window.jpg","vol":"Book 01","format":"hardcover"},"lx-the-city-the-elevator":{"sku":"lx-the-city-the-elevator","title":"The Elevator","price":12.99,"cover":"covers/the-city-the-elevator.jpg","vol":"Book 02","format":"ebook"},"lx-the-city-the-elevator-pb":{"sku":"lx-the-city-the-elevator-pb","title":"The Elevator","price":22.99,"cover":"covers/the-city-the-elevator.jpg","vol":"Book 02","format":"paperback"},"lx-the-city-the-elevator-hc":{"sku":"lx-the-city-the-elevator-hc","title":"The Elevator","price":31.99,"cover":"covers/the-city-the-elevator.jpg","vol":"Book 02","format":"hardcover"},"lx-the-city-coat-check":{"sku":"lx-the-city-coat-check","title":"Coat Check","price":12.99,"cover":"covers/the-city-coat-check.jpg","vol":"Book 03","format":"ebook"},"lx-the-city-coat-check-pb":{"sku":"lx-the-city-coat-check-pb","title":"Coat Check","price":22.99,"cover":"covers/the-city-coat-check.jpg","vol":"Book 03","format":"paperback"},"lx-the-city-coat-check-hc":{"sku":"lx-the-city-coat-check-hc","title":"Coat Check","price":31.99,"cover":"covers/the-city-coat-check.jpg","vol":"Book 03","format":"hardcover"},"lx-the-city-rain-on-mercer":{"sku":"lx-the-city-rain-on-mercer","title":"Rain on Mercer","price":12.99,"cover":"covers/the-city-rain-on-mercer.jpg","vol":"Book 04","format":"ebook"},"lx-the-city-rain-on-mercer-pb":{"sku":"lx-the-city-rain-on-mercer-pb","title":"Rain on Mercer","price":22.99,"cover":"covers/the-city-rain-on-mercer.jpg","vol":"Book 04","format":"paperback"},"lx-the-city-rain-on-mercer-hc":{"sku":"lx-the-city-rain-on-mercer-hc","title":"Rain on Mercer","price":31.99,"cover":"covers/the-city-rain-on-mercer.jpg","vol":"Book 04","format":"hardcover"},"lx-the-city-last-train":{"sku":"lx-the-city-last-train","title":"Last Train","price":12.99,"cover":"covers/the-city-last-train.jpg","vol":"Book 05","format":"ebook"},"lx-the-city-last-train-pb":{"sku":"lx-the-city-last-train-pb","title":"Last Train","price":22.99,"cover":"covers/the-city-last-train.jpg","vol":"Book 05","format":"paperback"},"lx-the-city-last-train-hc":{"sku":"lx-the-city-last-train-hc","title":"Last Train","price":31.99,"cover":"covers/the-city-last-train.jpg","vol":"Book 05","format":"hardcover"},"lx-the-city-hotel-key":{"sku":"lx-the-city-hotel-key","title":"Hotel Key","price":12.99,"cover":"covers/the-city-hotel-key.jpg","vol":"Book 06","format":"ebook"},"lx-the-city-hotel-key-pb":{"sku":"lx-the-city-hotel-key-pb","title":"Hotel Key","price":22.99,"cover":"covers/the-city-hotel-key.jpg","vol":"Book 06","format":"paperback"},"lx-the-city-hotel-key-hc":{"sku":"lx-the-city-hotel-key-hc","title":"Hotel Key","price":31.99,"cover":"covers/the-city-hotel-key.jpg","vol":"Book 06","format":"hardcover"},"lx-the-city-crosswalk":{"sku":"lx-the-city-crosswalk","title":"Crosswalk","price":12.99,"cover":"covers/the-city-crosswalk.jpg","vol":"Book 07","format":"ebook"},"lx-the-city-crosswalk-pb":{"sku":"lx-the-city-crosswalk-pb","title":"Crosswalk","price":22.99,"cover":"covers/the-city-crosswalk.jpg","vol":"Book 07","format":"paperback"},"lx-the-city-crosswalk-hc":{"sku":"lx-the-city-crosswalk-hc","title":"Crosswalk","price":31.99,"cover":"covers/the-city-crosswalk.jpg","vol":"Book 07","format":"hardcover"},"lx-the-city-the-apartment-above":{"sku":"lx-the-city-the-apartment-above","title":"The Apartment Above","price":12.99,"cover":"covers/the-city-the-apartment-above.jpg","vol":"Book 08","format":"ebook"},"lx-the-city-the-apartment-above-pb":{"sku":"lx-the-city-the-apartment-above-pb","title":"The Apartment Above","price":22.99,"cover":"covers/the-city-the-apartment-above.jpg","vol":"Book 08","format":"paperback"},"lx-the-city-the-apartment-above-hc":{"sku":"lx-the-city-the-apartment-above-hc","title":"The Apartment Above","price":31.99,"cover":"covers/the-city-the-apartment-above.jpg","vol":"Book 08","format":"hardcover"},"lx-the-city-anonymous":{"sku":"lx-the-city-anonymous","title":"Anonymous","price":12.99,"cover":"covers/the-city-anonymous.jpg","vol":"Book 09","format":"ebook"},"lx-the-city-anonymous-pb":{"sku":"lx-the-city-anonymous-pb","title":"Anonymous","price":22.99,"cover":"covers/the-city-anonymous.jpg","vol":"Book 09","format":"paperback"},"lx-the-city-anonymous-hc":{"sku":"lx-the-city-anonymous-hc","title":"Anonymous","price":31.99,"cover":"covers/the-city-anonymous.jpg","vol":"Book 09","format":"hardcover"},"lx-the-city-morning-city":{"sku":"lx-the-city-morning-city","title":"Morning City","price":12.99,"cover":"covers/the-city-morning-city.jpg","vol":"Book 10","format":"ebook"},"lx-the-city-morning-city-pb":{"sku":"lx-the-city-morning-city-pb","title":"Morning City","price":22.99,"cover":"covers/the-city-morning-city.jpg","vol":"Book 10","format":"paperback"},"lx-the-city-morning-city-hc":{"sku":"lx-the-city-morning-city-hc","title":"Morning City","price":31.99,"cover":"covers/the-city-morning-city.jpg","vol":"Book 10","format":"hardcover"},"lx-the-return-the-drive-back":{"sku":"lx-the-return-the-drive-back","title":"The Drive Back","price":12.99,"cover":"covers/the-return-the-drive-back.jpg","vol":"Book 01","format":"ebook"},"lx-the-return-the-drive-back-pb":{"sku":"lx-the-return-the-drive-back-pb","title":"The Drive Back","price":22.99,"cover":"covers/the-return-the-drive-back.jpg","vol":"Book 01","format":"paperback"},"lx-the-return-the-drive-back-hc":{"sku":"lx-the-return-the-drive-back-hc","title":"The Drive Back","price":31.99,"cover":"covers/the-return-the-drive-back.jpg","vol":"Book 01","format":"hardcover"},"lx-the-return-her-mothers-kitchen":{"sku":"lx-the-return-her-mothers-kitchen","title":"Her Mother's Kitchen","price":12.99,"cover":"covers/the-return-her-mothers-kitchen.jpg","vol":"Book 02","format":"ebook"},"lx-the-return-her-mothers-kitchen-pb":{"sku":"lx-the-return-her-mothers-kitchen-pb","title":"Her Mother's Kitchen","price":22.99,"cover":"covers/the-return-her-mothers-kitchen.jpg","vol":"Book 02","format":"paperback"},"lx-the-return-her-mothers-kitchen-hc":{"sku":"lx-the-return-her-mothers-kitchen-hc","title":"Her Mother's Kitchen","price":31.99,"cover":"covers/the-return-her-mothers-kitchen.jpg","vol":"Book 02","format":"hardcover"},"lx-the-return-the-room-she-left":{"sku":"lx-the-return-the-room-she-left","title":"The Room She Left","price":12.99,"cover":"covers/the-return-the-room-she-left.jpg","vol":"Book 03","format":"ebook"},"lx-the-return-the-room-she-left-pb":{"sku":"lx-the-return-the-room-she-left-pb","title":"The Room She Left","price":22.99,"cover":"covers/the-return-the-room-she-left.jpg","vol":"Book 03","format":"paperback"},"lx-the-return-the-room-she-left-hc":{"sku":"lx-the-return-the-room-she-left-hc","title":"The Room She Left","price":31.99,"cover":"covers/the-return-the-room-she-left.jpg","vol":"Book 03","format":"hardcover"},"lx-the-return-old-key":{"sku":"lx-the-return-old-key","title":"Old Key","price":12.99,"cover":"covers/the-return-old-key.jpg","vol":"Book 04","format":"ebook"},"lx-the-return-old-key-pb":{"sku":"lx-the-return-old-key-pb","title":"Old Key","price":22.99,"cover":"covers/the-return-old-key.jpg","vol":"Book 04","format":"paperback"},"lx-the-return-old-key-hc":{"sku":"lx-the-return-old-key-hc","title":"Old Key","price":31.99,"cover":"covers/the-return-old-key.jpg","vol":"Book 04","format":"hardcover"},"lx-the-return-sunday-visit":{"sku":"lx-the-return-sunday-visit","title":"Sunday Visit","price":12.99,"cover":"covers/the-return-sunday-visit.jpg","vol":"Book 05","format":"ebook"},"lx-the-return-sunday-visit-pb":{"sku":"lx-the-return-sunday-visit-pb","title":"Sunday Visit","price":22.99,"cover":"covers/the-return-sunday-visit.jpg","vol":"Book 05","format":"paperback"},"lx-the-return-sunday-visit-hc":{"sku":"lx-the-return-sunday-visit-hc","title":"Sunday Visit","price":31.99,"cover":"covers/the-return-sunday-visit.jpg","vol":"Book 05","format":"hardcover"},"lx-the-return-what-the-town-kept":{"sku":"lx-the-return-what-the-town-kept","title":"What the Town Kept","price":12.99,"cover":"covers/the-return-what-the-town-kept.jpg","vol":"Book 06","format":"ebook"},"lx-the-return-what-the-town-kept-pb":{"sku":"lx-the-return-what-the-town-kept-pb","title":"What the Town Kept","price":22.99,"cover":"covers/the-return-what-the-town-kept.jpg","vol":"Book 06","format":"paperback"},"lx-the-return-what-the-town-kept-hc":{"sku":"lx-the-return-what-the-town-kept-hc","title":"What the Town Kept","price":31.99,"cover":"covers/the-return-what-the-town-kept.jpg","vol":"Book 06","format":"hardcover"},"lx-the-return-photographs":{"sku":"lx-the-return-photographs","title":"Photographs","price":12.99,"cover":"covers/the-return-photographs.jpg","vol":"Book 07","format":"ebook"},"lx-the-return-photographs-pb":{"sku":"lx-the-return-photographs-pb","title":"Photographs","price":22.99,"cover":"covers/the-return-photographs.jpg","vol":"Book 07","format":"paperback"},"lx-the-return-photographs-hc":{"sku":"lx-the-return-photographs-hc","title":"Photographs","price":31.99,"cover":"covers/the-return-photographs.jpg","vol":"Book 07","format":"hardcover"},"lx-the-return-the-apology":{"sku":"lx-the-return-the-apology","title":"The Apology","price":12.99,"cover":"covers/the-return-the-apology.jpg","vol":"Book 08","format":"ebook"},"lx-the-return-the-apology-pb":{"sku":"lx-the-return-the-apology-pb","title":"The Apology","price":22.99,"cover":"covers/the-return-the-apology.jpg","vol":"Book 08","format":"paperback"},"lx-the-return-the-apology-hc":{"sku":"lx-the-return-the-apology-hc","title":"The Apology","price":31.99,"cover":"covers/the-return-the-apology.jpg","vol":"Book 08","format":"hardcover"},"lx-the-return-porch-light":{"sku":"lx-the-return-porch-light","title":"Porch Light","price":12.99,"cover":"covers/the-return-porch-light.jpg","vol":"Book 09","format":"ebook"},"lx-the-return-porch-light-pb":{"sku":"lx-the-return-porch-light-pb","title":"Porch Light","price":22.99,"cover":"covers/the-return-porch-light.jpg","vol":"Book 09","format":"paperback"},"lx-the-return-porch-light-hc":{"sku":"lx-the-return-porch-light-hc","title":"Porch Light","price":31.99,"cover":"covers/the-return-porch-light.jpg","vol":"Book 09","format":"hardcover"},"lx-the-return-staying-the-night":{"sku":"lx-the-return-staying-the-night","title":"Staying the Night","price":12.99,"cover":"covers/the-return-staying-the-night.jpg","vol":"Book 10","format":"ebook"},"lx-the-return-staying-the-night-pb":{"sku":"lx-the-return-staying-the-night-pb","title":"Staying the Night","price":22.99,"cover":"covers/the-return-staying-the-night.jpg","vol":"Book 10","format":"paperback"},"lx-the-return-staying-the-night-hc":{"sku":"lx-the-return-staying-the-night-hc","title":"Staying the Night","price":31.99,"cover":"covers/the-return-staying-the-night.jpg","vol":"Book 10","format":"hardcover"},"lx-the-stranger-platform-three":{"sku":"lx-the-stranger-platform-three","title":"Platform Three","price":12.99,"cover":"covers/the-stranger-platform-three.jpg","vol":"Book 01","format":"ebook"},"lx-the-stranger-platform-three-pb":{"sku":"lx-the-stranger-platform-three-pb","title":"Platform Three","price":22.99,"cover":"covers/the-stranger-platform-three.jpg","vol":"Book 01","format":"paperback"},"lx-the-stranger-platform-three-hc":{"sku":"lx-the-stranger-platform-three-hc","title":"Platform Three","price":31.99,"cover":"covers/the-stranger-platform-three.jpg","vol":"Book 01","format":"hardcover"},"lx-the-stranger-the-wrong-coat":{"sku":"lx-the-stranger-the-wrong-coat","title":"The Wrong Coat","price":12.99,"cover":"covers/the-stranger-the-wrong-coat.jpg","vol":"Book 02","format":"ebook"},"lx-the-stranger-the-wrong-coat-pb":{"sku":"lx-the-stranger-the-wrong-coat-pb","title":"The Wrong Coat","price":22.99,"cover":"covers/the-stranger-the-wrong-coat.jpg","vol":"Book 02","format":"paperback"},"lx-the-stranger-the-wrong-coat-hc":{"sku":"lx-the-stranger-the-wrong-coat-hc","title":"The Wrong Coat","price":31.99,"cover":"covers/the-stranger-the-wrong-coat.jpg","vol":"Book 02","format":"hardcover"},"lx-the-stranger-rain-delay":{"sku":"lx-the-stranger-rain-delay","title":"Rain Delay","price":12.99,"cover":"covers/the-stranger-rain-delay.jpg","vol":"Book 03","format":"ebook"},"lx-the-stranger-rain-delay-pb":{"sku":"lx-the-stranger-rain-delay-pb","title":"Rain Delay","price":22.99,"cover":"covers/the-stranger-rain-delay.jpg","vol":"Book 03","format":"paperback"},"lx-the-stranger-rain-delay-hc":{"sku":"lx-the-stranger-rain-delay-hc","title":"Rain Delay","price":31.99,"cover":"covers/the-stranger-rain-delay.jpg","vol":"Book 03","format":"hardcover"},"lx-the-stranger-shared-table":{"sku":"lx-the-stranger-shared-table","title":"Shared Table","price":12.99,"cover":"covers/the-stranger-shared-table.jpg","vol":"Book 04","format":"ebook"},"lx-the-stranger-shared-table-pb":{"sku":"lx-the-stranger-shared-table-pb","title":"Shared Table","price":22.99,"cover":"covers/the-stranger-shared-table.jpg","vol":"Book 04","format":"paperback"},"lx-the-stranger-shared-table-hc":{"sku":"lx-the-stranger-shared-table-hc","title":"Shared Table","price":31.99,"cover":"covers/the-stranger-shared-table.jpg","vol":"Book 04","format":"hardcover"},"lx-the-stranger-the-ferry":{"sku":"lx-the-stranger-the-ferry","title":"The Ferry","price":12.99,"cover":"covers/the-stranger-the-ferry.jpg","vol":"Book 05","format":"ebook"},"lx-the-stranger-the-ferry-pb":{"sku":"lx-the-stranger-the-ferry-pb","title":"The Ferry","price":22.99,"cover":"covers/the-stranger-the-ferry.jpg","vol":"Book 05","format":"paperback"},"lx-the-stranger-the-ferry-hc":{"sku":"lx-the-stranger-the-ferry-hc","title":"The Ferry","price":31.99,"cover":"covers/the-stranger-the-ferry.jpg","vol":"Book 05","format":"hardcover"},"lx-the-stranger-lost-glove":{"sku":"lx-the-stranger-lost-glove","title":"Lost Glove","price":12.99,"cover":"covers/the-stranger-lost-glove.jpg","vol":"Book 06","format":"ebook"},"lx-the-stranger-lost-glove-pb":{"sku":"lx-the-stranger-lost-glove-pb","title":"Lost Glove","price":22.99,"cover":"covers/the-stranger-lost-glove.jpg","vol":"Book 06","format":"paperback"},"lx-the-stranger-lost-glove-hc":{"sku":"lx-the-stranger-lost-glove-hc","title":"Lost Glove","price":31.99,"cover":"covers/the-stranger-lost-glove.jpg","vol":"Book 06","format":"hardcover"},"lx-the-stranger-the-note":{"sku":"lx-the-stranger-the-note","title":"The Note","price":12.99,"cover":"covers/the-stranger-the-note.jpg","vol":"Book 07","format":"ebook"},"lx-the-stranger-the-note-pb":{"sku":"lx-the-stranger-the-note-pb","title":"The Note","price":22.99,"cover":"covers/the-stranger-the-note.jpg","vol":"Book 07","format":"paperback"},"lx-the-stranger-the-note-hc":{"sku":"lx-the-stranger-the-note-hc","title":"The Note","price":31.99,"cover":"covers/the-stranger-the-note.jpg","vol":"Book 07","format":"hardcover"},"lx-the-stranger-overnight":{"sku":"lx-the-stranger-overnight","title":"Overnight","price":12.99,"cover":"covers/the-stranger-overnight.jpg","vol":"Book 08","format":"ebook"},"lx-the-stranger-overnight-pb":{"sku":"lx-the-stranger-overnight-pb","title":"Overnight","price":22.99,"cover":"covers/the-stranger-overnight.jpg","vol":"Book 08","format":"paperback"},"lx-the-stranger-overnight-hc":{"sku":"lx-the-stranger-overnight-hc","title":"Overnight","price":31.99,"cover":"covers/the-stranger-overnight.jpg","vol":"Book 08","format":"hardcover"},"lx-the-stranger-almost":{"sku":"lx-the-stranger-almost","title":"Almost","price":12.99,"cover":"covers/the-stranger-almost.jpg","vol":"Book 09","format":"ebook"},"lx-the-stranger-almost-pb":{"sku":"lx-the-stranger-almost-pb","title":"Almost","price":22.99,"cover":"covers/the-stranger-almost.jpg","vol":"Book 09","format":"paperback"},"lx-the-stranger-almost-hc":{"sku":"lx-the-stranger-almost-hc","title":"Almost","price":31.99,"cover":"covers/the-stranger-almost.jpg","vol":"Book 09","format":"hardcover"},"lx-the-stranger-his-name":{"sku":"lx-the-stranger-his-name","title":"His Name","price":12.99,"cover":"covers/the-stranger-his-name.jpg","vol":"Book 10","format":"ebook"},"lx-the-stranger-his-name-pb":{"sku":"lx-the-stranger-his-name-pb","title":"His Name","price":22.99,"cover":"covers/the-stranger-his-name.jpg","vol":"Book 10","format":"paperback"},"lx-the-stranger-his-name-hc":{"sku":"lx-the-stranger-his-name-hc","title":"His Name","price":31.99,"cover":"covers/the-stranger-his-name.jpg","vol":"Book 10","format":"hardcover"},"lx-the-neighbor-the-fence":{"sku":"lx-the-neighbor-the-fence","title":"The Fence","price":12.99,"cover":"covers/the-neighbor-the-fence.jpg","vol":"Book 01","format":"ebook"},"lx-the-neighbor-the-fence-pb":{"sku":"lx-the-neighbor-the-fence-pb","title":"The Fence","price":22.99,"cover":"covers/the-neighbor-the-fence.jpg","vol":"Book 01","format":"paperback"},"lx-the-neighbor-the-fence-hc":{"sku":"lx-the-neighbor-the-fence-hc","title":"The Fence","price":31.99,"cover":"covers/the-neighbor-the-fence.jpg","vol":"Book 01","format":"hardcover"},"lx-the-neighbor-morning-coffee":{"sku":"lx-the-neighbor-morning-coffee","title":"Morning Coffee","price":12.99,"cover":"covers/the-neighbor-morning-coffee.jpg","vol":"Book 02","format":"ebook"},"lx-the-neighbor-morning-coffee-pb":{"sku":"lx-the-neighbor-morning-coffee-pb","title":"Morning Coffee","price":22.99,"cover":"covers/the-neighbor-morning-coffee.jpg","vol":"Book 02","format":"paperback"},"lx-the-neighbor-morning-coffee-hc":{"sku":"lx-the-neighbor-morning-coffee-hc","title":"Morning Coffee","price":31.99,"cover":"covers/the-neighbor-morning-coffee.jpg","vol":"Book 02","format":"hardcover"},"lx-the-neighbor-borrowed-sugar":{"sku":"lx-the-neighbor-borrowed-sugar","title":"Borrowed Sugar","price":12.99,"cover":"covers/the-neighbor-borrowed-sugar.jpg","vol":"Book 03","format":"ebook"},"lx-the-neighbor-borrowed-sugar-pb":{"sku":"lx-the-neighbor-borrowed-sugar-pb","title":"Borrowed Sugar","price":22.99,"cover":"covers/the-neighbor-borrowed-sugar.jpg","vol":"Book 03","format":"paperback"},"lx-the-neighbor-borrowed-sugar-hc":{"sku":"lx-the-neighbor-borrowed-sugar-hc","title":"Borrowed Sugar","price":31.99,"cover":"covers/the-neighbor-borrowed-sugar.jpg","vol":"Book 03","format":"hardcover"},"lx-the-neighbor-the-dog":{"sku":"lx-the-neighbor-the-dog","title":"The Dog","price":12.99,"cover":"covers/the-neighbor-the-dog.jpg","vol":"Book 04","format":"ebook"},"lx-the-neighbor-the-dog-pb":{"sku":"lx-the-neighbor-the-dog-pb","title":"The Dog","price":22.99,"cover":"covers/the-neighbor-the-dog.jpg","vol":"Book 04","format":"paperback"},"lx-the-neighbor-the-dog-hc":{"sku":"lx-the-neighbor-the-dog-hc","title":"The Dog","price":31.99,"cover":"covers/the-neighbor-the-dog.jpg","vol":"Book 04","format":"hardcover"},"lx-the-neighbor-shared-wall":{"sku":"lx-the-neighbor-shared-wall","title":"Shared Wall","price":12.99,"cover":"covers/the-neighbor-shared-wall.jpg","vol":"Book 05","format":"ebook"},"lx-the-neighbor-shared-wall-pb":{"sku":"lx-the-neighbor-shared-wall-pb","title":"Shared Wall","price":22.99,"cover":"covers/the-neighbor-shared-wall.jpg","vol":"Book 05","format":"paperback"},"lx-the-neighbor-shared-wall-hc":{"sku":"lx-the-neighbor-shared-wall-hc","title":"Shared Wall","price":31.99,"cover":"covers/the-neighbor-shared-wall.jpg","vol":"Book 05","format":"hardcover"},"lx-the-neighbor-garden-gate":{"sku":"lx-the-neighbor-garden-gate","title":"Garden Gate","price":12.99,"cover":"covers/the-neighbor-garden-gate.jpg","vol":"Book 06","format":"ebook"},"lx-the-neighbor-garden-gate-pb":{"sku":"lx-the-neighbor-garden-gate-pb","title":"Garden Gate","price":22.99,"cover":"covers/the-neighbor-garden-gate.jpg","vol":"Book 06","format":"paperback"},"lx-the-neighbor-garden-gate-hc":{"sku":"lx-the-neighbor-garden-gate-hc","title":"Garden Gate","price":31.99,"cover":"covers/the-neighbor-garden-gate.jpg","vol":"Book 06","format":"hardcover"},"lx-the-neighbor-storm-window":{"sku":"lx-the-neighbor-storm-window","title":"Storm Window","price":12.99,"cover":"covers/the-neighbor-storm-window.jpg","vol":"Book 07","format":"ebook"},"lx-the-neighbor-storm-window-pb":{"sku":"lx-the-neighbor-storm-window-pb","title":"Storm Window","price":22.99,"cover":"covers/the-neighbor-storm-window.jpg","vol":"Book 07","format":"paperback"},"lx-the-neighbor-storm-window-hc":{"sku":"lx-the-neighbor-storm-window-hc","title":"Storm Window","price":31.99,"cover":"covers/the-neighbor-storm-window.jpg","vol":"Book 07","format":"hardcover"},"lx-the-neighbor-spare-key":{"sku":"lx-the-neighbor-spare-key","title":"Spare Key","price":12.99,"cover":"covers/the-neighbor-spare-key.jpg","vol":"Book 08","format":"ebook"},"lx-the-neighbor-spare-key-pb":{"sku":"lx-the-neighbor-spare-key-pb","title":"Spare Key","price":22.99,"cover":"covers/the-neighbor-spare-key.jpg","vol":"Book 08","format":"paperback"},"lx-the-neighbor-spare-key-hc":{"sku":"lx-the-neighbor-spare-key-hc","title":"Spare Key","price":31.99,"cover":"covers/the-neighbor-spare-key.jpg","vol":"Book 08","format":"hardcover"},"lx-the-neighbor-the-invitation":{"sku":"lx-the-neighbor-the-invitation","title":"The Invitation","price":12.99,"cover":"covers/the-neighbor-the-invitation.jpg","vol":"Book 09","format":"ebook"},"lx-the-neighbor-the-invitation-pb":{"sku":"lx-the-neighbor-the-invitation-pb","title":"The Invitation","price":22.99,"cover":"covers/the-neighbor-the-invitation.jpg","vol":"Book 09","format":"paperback"},"lx-the-neighbor-the-invitation-hc":{"sku":"lx-the-neighbor-the-invitation-hc","title":"The Invitation","price":31.99,"cover":"covers/the-neighbor-the-invitation.jpg","vol":"Book 09","format":"hardcover"},"lx-the-neighbor-across":{"sku":"lx-the-neighbor-across","title":"Across","price":12.99,"cover":"covers/the-neighbor-across.jpg","vol":"Book 10","format":"ebook"},"lx-the-neighbor-across-pb":{"sku":"lx-the-neighbor-across-pb","title":"Across","price":22.99,"cover":"covers/the-neighbor-across.jpg","vol":"Book 10","format":"paperback"},"lx-the-neighbor-across-hc":{"sku":"lx-the-neighbor-across-hc","title":"Across","price":31.99,"cover":"covers/the-neighbor-across.jpg","vol":"Book 10","format":"hardcover"},"lx-the-boss-the-offer":{"sku":"lx-the-boss-the-offer","title":"The Offer","price":12.99,"cover":"covers/the-boss-the-offer.jpg","vol":"Book 01","format":"ebook"},"lx-the-boss-the-offer-pb":{"sku":"lx-the-boss-the-offer-pb","title":"The Offer","price":22.99,"cover":"covers/the-boss-the-offer.jpg","vol":"Book 01","format":"paperback"},"lx-the-boss-the-offer-hc":{"sku":"lx-the-boss-the-offer-hc","title":"The Offer","price":31.99,"cover":"covers/the-boss-the-offer.jpg","vol":"Book 01","format":"hardcover"},"lx-the-boss-after-hours":{"sku":"lx-the-boss-after-hours","title":"After Hours","price":12.99,"cover":"covers/the-boss-after-hours.jpg","vol":"Book 02","format":"ebook"},"lx-the-boss-after-hours-pb":{"sku":"lx-the-boss-after-hours-pb","title":"After Hours","price":22.99,"cover":"covers/the-boss-after-hours.jpg","vol":"Book 02","format":"paperback"},"lx-the-boss-after-hours-hc":{"sku":"lx-the-boss-after-hours-hc","title":"After Hours","price":31.99,"cover":"covers/the-boss-after-hours.jpg","vol":"Book 02","format":"hardcover"},"lx-the-boss-the-review":{"sku":"lx-the-boss-the-review","title":"The Review","price":12.99,"cover":"covers/the-boss-the-review.jpg","vol":"Book 03","format":"ebook"},"lx-the-boss-the-review-pb":{"sku":"lx-the-boss-the-review-pb","title":"The Review","price":22.99,"cover":"covers/the-boss-the-review.jpg","vol":"Book 03","format":"paperback"},"lx-the-boss-the-review-hc":{"sku":"lx-the-boss-the-review-hc","title":"The Review","price":31.99,"cover":"covers/the-boss-the-review.jpg","vol":"Book 03","format":"hardcover"},"lx-the-boss-closed-door":{"sku":"lx-the-boss-closed-door","title":"Closed Door","price":12.99,"cover":"covers/the-boss-closed-door.jpg","vol":"Book 04","format":"ebook"},"lx-the-boss-closed-door-pb":{"sku":"lx-the-boss-closed-door-pb","title":"Closed Door","price":22.99,"cover":"covers/the-boss-closed-door.jpg","vol":"Book 04","format":"paperback"},"lx-the-boss-closed-door-hc":{"sku":"lx-the-boss-closed-door-hc","title":"Closed Door","price":31.99,"cover":"covers/the-boss-closed-door.jpg","vol":"Book 04","format":"hardcover"},"lx-the-boss-the-title":{"sku":"lx-the-boss-the-title","title":"The Title","price":12.99,"cover":"covers/the-boss-the-title.jpg","vol":"Book 05","format":"ebook"},"lx-the-boss-the-title-pb":{"sku":"lx-the-boss-the-title-pb","title":"The Title","price":22.99,"cover":"covers/the-boss-the-title.jpg","vol":"Book 05","format":"paperback"},"lx-the-boss-the-title-hc":{"sku":"lx-the-boss-the-title-hc","title":"The Title","price":31.99,"cover":"covers/the-boss-the-title.jpg","vol":"Book 05","format":"hardcover"},"lx-the-boss-the-trip":{"sku":"lx-the-boss-the-trip","title":"The Trip","price":12.99,"cover":"covers/the-boss-the-trip.jpg","vol":"Book 06","format":"ebook"},"lx-the-boss-the-trip-pb":{"sku":"lx-the-boss-the-trip-pb","title":"The Trip","price":22.99,"cover":"covers/the-boss-the-trip.jpg","vol":"Book 06","format":"paperback"},"lx-the-boss-the-trip-hc":{"sku":"lx-the-boss-the-trip-hc","title":"The Trip","price":31.99,"cover":"covers/the-boss-the-trip.jpg","vol":"Book 06","format":"hardcover"},"lx-the-boss-signature":{"sku":"lx-the-boss-signature","title":"Signature","price":12.99,"cover":"covers/the-boss-signature.jpg","vol":"Book 07","format":"ebook"},"lx-the-boss-signature-pb":{"sku":"lx-the-boss-signature-pb","title":"Signature","price":22.99,"cover":"covers/the-boss-signature.jpg","vol":"Book 07","format":"paperback"},"lx-the-boss-signature-hc":{"sku":"lx-the-boss-signature-hc","title":"Signature","price":31.99,"cover":"covers/the-boss-signature.jpg","vol":"Book 07","format":"hardcover"},"lx-the-boss-boundary":{"sku":"lx-the-boss-boundary","title":"Boundary","price":12.99,"cover":"covers/the-boss-boundary.jpg","vol":"Book 08","format":"ebook"},"lx-the-boss-boundary-pb":{"sku":"lx-the-boss-boundary-pb","title":"Boundary","price":22.99,"cover":"covers/the-boss-boundary.jpg","vol":"Book 08","format":"paperback"},"lx-the-boss-boundary-hc":{"sku":"lx-the-boss-boundary-hc","title":"Boundary","price":31.99,"cover":"covers/the-boss-boundary.jpg","vol":"Book 08","format":"hardcover"},"lx-the-boss-the-choice":{"sku":"lx-the-boss-the-choice","title":"The Choice","price":12.99,"cover":"covers/the-boss-the-choice.jpg","vol":"Book 09","format":"ebook"},"lx-the-boss-the-choice-pb":{"sku":"lx-the-boss-the-choice-pb","title":"The Choice","price":22.99,"cover":"covers/the-boss-the-choice.jpg","vol":"Book 09","format":"paperback"},"lx-the-boss-the-choice-hc":{"sku":"lx-the-boss-the-choice-hc","title":"The Choice","price":31.99,"cover":"covers/the-boss-the-choice.jpg","vol":"Book 09","format":"hardcover"},"lx-the-boss-equal":{"sku":"lx-the-boss-equal","title":"Equal","price":12.99,"cover":"covers/the-boss-equal.jpg","vol":"Book 10","format":"ebook"},"lx-the-boss-equal-pb":{"sku":"lx-the-boss-equal-pb","title":"Equal","price":22.99,"cover":"covers/the-boss-equal.jpg","vol":"Book 10","format":"paperback"},"lx-the-boss-equal-hc":{"sku":"lx-the-boss-equal-hc","title":"Equal","price":31.99,"cover":"covers/the-boss-equal.jpg","vol":"Book 10","format":"hardcover"},"lx-the-ex-the-text":{"sku":"lx-the-ex-the-text","title":"The Text","price":12.99,"cover":"covers/the-ex-the-text.jpg","vol":"Book 01","format":"ebook"},"lx-the-ex-the-text-pb":{"sku":"lx-the-ex-the-text-pb","title":"The Text","price":22.99,"cover":"covers/the-ex-the-text.jpg","vol":"Book 01","format":"paperback"},"lx-the-ex-the-text-hc":{"sku":"lx-the-ex-the-text-hc","title":"The Text","price":31.99,"cover":"covers/the-ex-the-text.jpg","vol":"Book 01","format":"hardcover"},"lx-the-ex-box-of-things":{"sku":"lx-the-ex-box-of-things","title":"Box of Things","price":12.99,"cover":"covers/the-ex-box-of-things.jpg","vol":"Book 02","format":"ebook"},"lx-the-ex-box-of-things-pb":{"sku":"lx-the-ex-box-of-things-pb","title":"Box of Things","price":22.99,"cover":"covers/the-ex-box-of-things.jpg","vol":"Book 02","format":"paperback"},"lx-the-ex-box-of-things-hc":{"sku":"lx-the-ex-box-of-things-hc","title":"Box of Things","price":31.99,"cover":"covers/the-ex-box-of-things.jpg","vol":"Book 02","format":"hardcover"},"lx-the-ex-mutual-friend":{"sku":"lx-the-ex-mutual-friend","title":"Mutual Friend","price":12.99,"cover":"covers/the-ex-mutual-friend.jpg","vol":"Book 03","format":"ebook"},"lx-the-ex-mutual-friend-pb":{"sku":"lx-the-ex-mutual-friend-pb","title":"Mutual Friend","price":22.99,"cover":"covers/the-ex-mutual-friend.jpg","vol":"Book 03","format":"paperback"},"lx-the-ex-mutual-friend-hc":{"sku":"lx-the-ex-mutual-friend-hc","title":"Mutual Friend","price":31.99,"cover":"covers/the-ex-mutual-friend.jpg","vol":"Book 03","format":"hardcover"},"lx-the-ex-the-wedding":{"sku":"lx-the-ex-the-wedding","title":"The Wedding","price":12.99,"cover":"covers/the-ex-the-wedding.jpg","vol":"Book 04","format":"ebook"},"lx-the-ex-the-wedding-pb":{"sku":"lx-the-ex-the-wedding-pb","title":"The Wedding","price":22.99,"cover":"covers/the-ex-the-wedding.jpg","vol":"Book 04","format":"paperback"},"lx-the-ex-the-wedding-hc":{"sku":"lx-the-ex-the-wedding-hc","title":"The Wedding","price":31.99,"cover":"covers/the-ex-the-wedding.jpg","vol":"Book 04","format":"hardcover"},"lx-the-ex-one-more-night":{"sku":"lx-the-ex-one-more-night","title":"One More Night","price":12.99,"cover":"covers/the-ex-one-more-night.jpg","vol":"Book 05","format":"ebook"},"lx-the-ex-one-more-night-pb":{"sku":"lx-the-ex-one-more-night-pb","title":"One More Night","price":22.99,"cover":"covers/the-ex-one-more-night.jpg","vol":"Book 05","format":"paperback"},"lx-the-ex-one-more-night-hc":{"sku":"lx-the-ex-one-more-night-hc","title":"One More Night","price":31.99,"cover":"covers/the-ex-one-more-night.jpg","vol":"Book 05","format":"hardcover"},"lx-the-ex-what-we-owed":{"sku":"lx-the-ex-what-we-owed","title":"What We Owed","price":12.99,"cover":"covers/the-ex-what-we-owed.jpg","vol":"Book 06","format":"ebook"},"lx-the-ex-what-we-owed-pb":{"sku":"lx-the-ex-what-we-owed-pb","title":"What We Owed","price":22.99,"cover":"covers/the-ex-what-we-owed.jpg","vol":"Book 06","format":"paperback"},"lx-the-ex-what-we-owed-hc":{"sku":"lx-the-ex-what-we-owed-hc","title":"What We Owed","price":31.99,"cover":"covers/the-ex-what-we-owed.jpg","vol":"Book 06","format":"hardcover"},"lx-the-ex-her-new-life":{"sku":"lx-the-ex-her-new-life","title":"Her New Life","price":12.99,"cover":"covers/the-ex-her-new-life.jpg","vol":"Book 07","format":"ebook"},"lx-the-ex-her-new-life-pb":{"sku":"lx-the-ex-her-new-life-pb","title":"Her New Life","price":22.99,"cover":"covers/the-ex-her-new-life.jpg","vol":"Book 07","format":"paperback"},"lx-the-ex-her-new-life-hc":{"sku":"lx-the-ex-her-new-life-hc","title":"Her New Life","price":31.99,"cover":"covers/the-ex-her-new-life.jpg","vol":"Book 07","format":"hardcover"},"lx-the-ex-the-call":{"sku":"lx-the-ex-the-call","title":"The Call","price":12.99,"cover":"covers/the-ex-the-call.jpg","vol":"Book 08","format":"ebook"},"lx-the-ex-the-call-pb":{"sku":"lx-the-ex-the-call-pb","title":"The Call","price":22.99,"cover":"covers/the-ex-the-call.jpg","vol":"Book 08","format":"paperback"},"lx-the-ex-the-call-hc":{"sku":"lx-the-ex-the-call-hc","title":"The Call","price":31.99,"cover":"covers/the-ex-the-call.jpg","vol":"Book 08","format":"hardcover"},"lx-the-ex-almost-again":{"sku":"lx-the-ex-almost-again","title":"Almost Again","price":12.99,"cover":"covers/the-ex-almost-again.jpg","vol":"Book 09","format":"ebook"},"lx-the-ex-almost-again-pb":{"sku":"lx-the-ex-almost-again-pb","title":"Almost Again","price":22.99,"cover":"covers/the-ex-almost-again.jpg","vol":"Book 09","format":"paperback"},"lx-the-ex-almost-again-hc":{"sku":"lx-the-ex-almost-again-hc","title":"Almost Again","price":31.99,"cover":"covers/the-ex-almost-again.jpg","vol":"Book 09","format":"hardcover"},"lx-the-ex-a-clean-ending":{"sku":"lx-the-ex-a-clean-ending","title":"A Clean Ending","price":12.99,"cover":"covers/the-ex-a-clean-ending.jpg","vol":"Book 10","format":"ebook"},"lx-the-ex-a-clean-ending-pb":{"sku":"lx-the-ex-a-clean-ending-pb","title":"A Clean Ending","price":22.99,"cover":"covers/the-ex-a-clean-ending.jpg","vol":"Book 10","format":"paperback"},"lx-the-ex-a-clean-ending-hc":{"sku":"lx-the-ex-a-clean-ending-hc","title":"A Clean Ending","price":31.99,"cover":"covers/the-ex-a-clean-ending.jpg","vol":"Book 10","format":"hardcover"},"lx-the-healer-the-appointment":{"sku":"lx-the-healer-the-appointment","title":"The Appointment","price":12.99,"cover":"covers/the-healer-the-appointment.jpg","vol":"Book 01","format":"ebook"},"lx-the-healer-the-appointment-pb":{"sku":"lx-the-healer-the-appointment-pb","title":"The Appointment","price":22.99,"cover":"covers/the-healer-the-appointment.jpg","vol":"Book 01","format":"paperback"},"lx-the-healer-the-appointment-hc":{"sku":"lx-the-healer-the-appointment-hc","title":"The Appointment","price":31.99,"cover":"covers/the-healer-the-appointment.jpg","vol":"Book 01","format":"hardcover"},"lx-the-healer-breathing":{"sku":"lx-the-healer-breathing","title":"Breathing","price":12.99,"cover":"covers/the-healer-breathing.jpg","vol":"Book 02","format":"ebook"},"lx-the-healer-breathing-pb":{"sku":"lx-the-healer-breathing-pb","title":"Breathing","price":22.99,"cover":"covers/the-healer-breathing.jpg","vol":"Book 02","format":"paperback"},"lx-the-healer-breathing-hc":{"sku":"lx-the-healer-breathing-hc","title":"Breathing","price":31.99,"cover":"covers/the-healer-breathing.jpg","vol":"Book 02","format":"hardcover"},"lx-the-healer-the-scar":{"sku":"lx-the-healer-the-scar","title":"The Scar","price":12.99,"cover":"covers/the-healer-the-scar.jpg","vol":"Book 03","format":"ebook"},"lx-the-healer-the-scar-pb":{"sku":"lx-the-healer-the-scar-pb","title":"The Scar","price":22.99,"cover":"covers/the-healer-the-scar.jpg","vol":"Book 03","format":"paperback"},"lx-the-healer-the-scar-hc":{"sku":"lx-the-healer-the-scar-hc","title":"The Scar","price":31.99,"cover":"covers/the-healer-the-scar.jpg","vol":"Book 03","format":"hardcover"},"lx-the-healer-the-question":{"sku":"lx-the-healer-the-question","title":"The Question","price":12.99,"cover":"covers/the-healer-the-question.jpg","vol":"Book 04","format":"ebook"},"lx-the-healer-the-question-pb":{"sku":"lx-the-healer-the-question-pb","title":"The Question","price":22.99,"cover":"covers/the-healer-the-question.jpg","vol":"Book 04","format":"paperback"},"lx-the-healer-the-question-hc":{"sku":"lx-the-healer-the-question-hc","title":"The Question","price":31.99,"cover":"covers/the-healer-the-question.jpg","vol":"Book 04","format":"hardcover"},"lx-the-healer-slow":{"sku":"lx-the-healer-slow","title":"Slow","price":12.99,"cover":"covers/the-healer-slow.jpg","vol":"Book 05","format":"ebook"},"lx-the-healer-slow-pb":{"sku":"lx-the-healer-slow-pb","title":"Slow","price":22.99,"cover":"covers/the-healer-slow.jpg","vol":"Book 05","format":"paperback"},"lx-the-healer-slow-hc":{"sku":"lx-the-healer-slow-hc","title":"Slow","price":31.99,"cover":"covers/the-healer-slow.jpg","vol":"Book 05","format":"hardcover"},"lx-the-healer-permission":{"sku":"lx-the-healer-permission","title":"Permission","price":12.99,"cover":"covers/the-healer-permission.jpg","vol":"Book 06","format":"ebook"},"lx-the-healer-permission-pb":{"sku":"lx-the-healer-permission-pb","title":"Permission","price":22.99,"cover":"covers/the-healer-permission.jpg","vol":"Book 06","format":"paperback"},"lx-the-healer-permission-hc":{"sku":"lx-the-healer-permission-hc","title":"Permission","price":31.99,"cover":"covers/the-healer-permission.jpg","vol":"Book 06","format":"hardcover"},"lx-the-healer-witness":{"sku":"lx-the-healer-witness","title":"Witness","price":12.99,"cover":"covers/the-healer-witness.jpg","vol":"Book 07","format":"ebook"},"lx-the-healer-witness-pb":{"sku":"lx-the-healer-witness-pb","title":"Witness","price":22.99,"cover":"covers/the-healer-witness.jpg","vol":"Book 07","format":"paperback"},"lx-the-healer-witness-hc":{"sku":"lx-the-healer-witness-hc","title":"Witness","price":31.99,"cover":"covers/the-healer-witness.jpg","vol":"Book 07","format":"hardcover"},"lx-the-healer-the-first-yes":{"sku":"lx-the-healer-the-first-yes","title":"The First Yes","price":12.99,"cover":"covers/the-healer-the-first-yes.jpg","vol":"Book 08","format":"ebook"},"lx-the-healer-the-first-yes-pb":{"sku":"lx-the-healer-the-first-yes-pb","title":"The First Yes","price":22.99,"cover":"covers/the-healer-the-first-yes.jpg","vol":"Book 08","format":"paperback"},"lx-the-healer-the-first-yes-hc":{"sku":"lx-the-healer-the-first-yes-hc","title":"The First Yes","price":31.99,"cover":"covers/the-healer-the-first-yes.jpg","vol":"Book 08","format":"hardcover"},"lx-the-healer-repair":{"sku":"lx-the-healer-repair","title":"Repair","price":12.99,"cover":"covers/the-healer-repair.jpg","vol":"Book 09","format":"ebook"},"lx-the-healer-repair-pb":{"sku":"lx-the-healer-repair-pb","title":"Repair","price":22.99,"cover":"covers/the-healer-repair.jpg","vol":"Book 09","format":"paperback"},"lx-the-healer-repair-hc":{"sku":"lx-the-healer-repair-hc","title":"Repair","price":31.99,"cover":"covers/the-healer-repair.jpg","vol":"Book 09","format":"hardcover"},"lx-the-healer-whole":{"sku":"lx-the-healer-whole","title":"Whole","price":12.99,"cover":"covers/the-healer-whole.jpg","vol":"Book 10","format":"ebook"},"lx-the-healer-whole-pb":{"sku":"lx-the-healer-whole-pb","title":"Whole","price":22.99,"cover":"covers/the-healer-whole.jpg","vol":"Book 10","format":"paperback"},"lx-the-healer-whole-hc":{"sku":"lx-the-healer-whole-hc","title":"Whole","price":31.99,"cover":"covers/the-healer-whole.jpg","vol":"Book 10","format":"hardcover"},"lx-the-season-june":{"sku":"lx-the-season-june","title":"June","price":12.99,"cover":"covers/the-season-june.jpg","vol":"Book 01","format":"ebook"},"lx-the-season-june-pb":{"sku":"lx-the-season-june-pb","title":"June","price":22.99,"cover":"covers/the-season-june.jpg","vol":"Book 01","format":"paperback"},"lx-the-season-june-hc":{"sku":"lx-the-season-june-hc","title":"June","price":31.99,"cover":"covers/the-season-june.jpg","vol":"Book 01","format":"hardcover"},"lx-the-season-the-cottage":{"sku":"lx-the-season-the-cottage","title":"The Cottage","price":12.99,"cover":"covers/the-season-the-cottage.jpg","vol":"Book 02","format":"ebook"},"lx-the-season-the-cottage-pb":{"sku":"lx-the-season-the-cottage-pb","title":"The Cottage","price":22.99,"cover":"covers/the-season-the-cottage.jpg","vol":"Book 02","format":"paperback"},"lx-the-season-the-cottage-hc":{"sku":"lx-the-season-the-cottage-hc","title":"The Cottage","price":31.99,"cover":"covers/the-season-the-cottage.jpg","vol":"Book 02","format":"hardcover"},"lx-the-season-august-heat":{"sku":"lx-the-season-august-heat","title":"August Heat","price":12.99,"cover":"covers/the-season-august-heat.jpg","vol":"Book 03","format":"ebook"},"lx-the-season-august-heat-pb":{"sku":"lx-the-season-august-heat-pb","title":"August Heat","price":22.99,"cover":"covers/the-season-august-heat.jpg","vol":"Book 03","format":"paperback"},"lx-the-season-august-heat-hc":{"sku":"lx-the-season-august-heat-hc","title":"August Heat","price":31.99,"cover":"covers/the-season-august-heat.jpg","vol":"Book 03","format":"hardcover"},"lx-the-season-last-weekend":{"sku":"lx-the-season-last-weekend","title":"Last Weekend","price":12.99,"cover":"covers/the-season-last-weekend.jpg","vol":"Book 04","format":"ebook"},"lx-the-season-last-weekend-pb":{"sku":"lx-the-season-last-weekend-pb","title":"Last Weekend","price":22.99,"cover":"covers/the-season-last-weekend.jpg","vol":"Book 04","format":"paperback"},"lx-the-season-last-weekend-hc":{"sku":"lx-the-season-last-weekend-hc","title":"Last Weekend","price":31.99,"cover":"covers/the-season-last-weekend.jpg","vol":"Book 04","format":"hardcover"},"lx-the-season-high-summer":{"sku":"lx-the-season-high-summer","title":"High Summer","price":12.99,"cover":"covers/the-season-high-summer.jpg","vol":"Book 05","format":"ebook"},"lx-the-season-high-summer-pb":{"sku":"lx-the-season-high-summer-pb","title":"High Summer","price":22.99,"cover":"covers/the-season-high-summer.jpg","vol":"Book 05","format":"paperback"},"lx-the-season-high-summer-hc":{"sku":"lx-the-season-high-summer-hc","title":"High Summer","price":31.99,"cover":"covers/the-season-high-summer.jpg","vol":"Book 05","format":"hardcover"},"lx-the-season-the-market":{"sku":"lx-the-season-the-market","title":"The Market","price":12.99,"cover":"covers/the-season-the-market.jpg","vol":"Book 06","format":"ebook"},"lx-the-season-the-market-pb":{"sku":"lx-the-season-the-market-pb","title":"The Market","price":22.99,"cover":"covers/the-season-the-market.jpg","vol":"Book 06","format":"paperback"},"lx-the-season-the-market-hc":{"sku":"lx-the-season-the-market-hc","title":"The Market","price":31.99,"cover":"covers/the-season-the-market.jpg","vol":"Book 06","format":"hardcover"},"lx-the-season-rain-week":{"sku":"lx-the-season-rain-week","title":"Rain Week","price":12.99,"cover":"covers/the-season-rain-week.jpg","vol":"Book 07","format":"ebook"},"lx-the-season-rain-week-pb":{"sku":"lx-the-season-rain-week-pb","title":"Rain Week","price":22.99,"cover":"covers/the-season-rain-week.jpg","vol":"Book 07","format":"paperback"},"lx-the-season-rain-week-hc":{"sku":"lx-the-season-rain-week-hc","title":"Rain Week","price":31.99,"cover":"covers/the-season-rain-week.jpg","vol":"Book 07","format":"hardcover"},"lx-the-season-leaving-day":{"sku":"lx-the-season-leaving-day","title":"Leaving Day","price":12.99,"cover":"covers/the-season-leaving-day.jpg","vol":"Book 08","format":"ebook"},"lx-the-season-leaving-day-pb":{"sku":"lx-the-season-leaving-day-pb","title":"Leaving Day","price":22.99,"cover":"covers/the-season-leaving-day.jpg","vol":"Book 08","format":"paperback"},"lx-the-season-leaving-day-hc":{"sku":"lx-the-season-leaving-day-hc","title":"Leaving Day","price":31.99,"cover":"covers/the-season-leaving-day.jpg","vol":"Book 08","format":"hardcover"},"lx-the-season-what-summer-keeps":{"sku":"lx-the-season-what-summer-keeps","title":"What Summer Keeps","price":12.99,"cover":"covers/the-season-what-summer-keeps.jpg","vol":"Book 09","format":"ebook"},"lx-the-season-what-summer-keeps-pb":{"sku":"lx-the-season-what-summer-keeps-pb","title":"What Summer Keeps","price":22.99,"cover":"covers/the-season-what-summer-keeps.jpg","vol":"Book 09","format":"paperback"},"lx-the-season-what-summer-keeps-hc":{"sku":"lx-the-season-what-summer-keeps-hc","title":"What Summer Keeps","price":31.99,"cover":"covers/the-season-what-summer-keeps.jpg","vol":"Book 09","format":"hardcover"},"lx-the-season-october-letter":{"sku":"lx-the-season-october-letter","title":"October Letter","price":12.99,"cover":"covers/the-season-october-letter.jpg","vol":"Book 10","format":"ebook"},"lx-the-season-october-letter-pb":{"sku":"lx-the-season-october-letter-pb","title":"October Letter","price":22.99,"cover":"covers/the-season-october-letter.jpg","vol":"Book 10","format":"paperback"},"lx-the-season-october-letter-hc":{"sku":"lx-the-season-october-letter-hc","title":"October Letter","price":31.99,"cover":"covers/the-season-october-letter.jpg","vol":"Book 10","format":"hardcover"},"lx-the-letter-unsent":{"sku":"lx-the-letter-unsent","title":"Unsent","price":12.99,"cover":"covers/the-letter-unsent.jpg","vol":"Book 01","format":"ebook"},"lx-the-letter-unsent-pb":{"sku":"lx-the-letter-unsent-pb","title":"Unsent","price":22.99,"cover":"covers/the-letter-unsent.jpg","vol":"Book 01","format":"paperback"},"lx-the-letter-unsent-hc":{"sku":"lx-the-letter-unsent-hc","title":"Unsent","price":31.99,"cover":"covers/the-letter-unsent.jpg","vol":"Book 01","format":"hardcover"},"lx-the-letter-the-first-reply":{"sku":"lx-the-letter-the-first-reply","title":"The First Reply","price":12.99,"cover":"covers/the-letter-the-first-reply.jpg","vol":"Book 02","format":"ebook"},"lx-the-letter-the-first-reply-pb":{"sku":"lx-the-letter-the-first-reply-pb","title":"The First Reply","price":22.99,"cover":"covers/the-letter-the-first-reply.jpg","vol":"Book 02","format":"paperback"},"lx-the-letter-the-first-reply-hc":{"sku":"lx-the-letter-the-first-reply-hc","title":"The First Reply","price":31.99,"cover":"covers/the-letter-the-first-reply.jpg","vol":"Book 02","format":"hardcover"},"lx-the-letter-stamp":{"sku":"lx-the-letter-stamp","title":"Stamp","price":12.99,"cover":"covers/the-letter-stamp.jpg","vol":"Book 03","format":"ebook"},"lx-the-letter-stamp-pb":{"sku":"lx-the-letter-stamp-pb","title":"Stamp","price":22.99,"cover":"covers/the-letter-stamp.jpg","vol":"Book 03","format":"paperback"},"lx-the-letter-stamp-hc":{"sku":"lx-the-letter-stamp-hc","title":"Stamp","price":31.99,"cover":"covers/the-letter-stamp.jpg","vol":"Book 03","format":"hardcover"},"lx-the-letter-time-zones":{"sku":"lx-the-letter-time-zones","title":"Time Zones","price":12.99,"cover":"covers/the-letter-time-zones.jpg","vol":"Book 04","format":"ebook"},"lx-the-letter-time-zones-pb":{"sku":"lx-the-letter-time-zones-pb","title":"Time Zones","price":22.99,"cover":"covers/the-letter-time-zones.jpg","vol":"Book 04","format":"paperback"},"lx-the-letter-time-zones-hc":{"sku":"lx-the-letter-time-zones-hc","title":"Time Zones","price":31.99,"cover":"covers/the-letter-time-zones.jpg","vol":"Book 04","format":"hardcover"},"lx-the-letter-the-photograph":{"sku":"lx-the-letter-the-photograph","title":"The Photograph","price":12.99,"cover":"covers/the-letter-the-photograph.jpg","vol":"Book 05","format":"ebook"},"lx-the-letter-the-photograph-pb":{"sku":"lx-the-letter-the-photograph-pb","title":"The Photograph","price":22.99,"cover":"covers/the-letter-the-photograph.jpg","vol":"Book 05","format":"paperback"},"lx-the-letter-the-photograph-hc":{"sku":"lx-the-letter-the-photograph-hc","title":"The Photograph","price":31.99,"cover":"covers/the-letter-the-photograph.jpg","vol":"Book 05","format":"hardcover"},"lx-the-letter-what-she-didnt-write":{"sku":"lx-the-letter-what-she-didnt-write","title":"What She Didn't Write","price":12.99,"cover":"covers/the-letter-what-she-didnt-write.jpg","vol":"Book 06","format":"ebook"},"lx-the-letter-what-she-didnt-write-pb":{"sku":"lx-the-letter-what-she-didnt-write-pb","title":"What She Didn't Write","price":22.99,"cover":"covers/the-letter-what-she-didnt-write.jpg","vol":"Book 06","format":"paperback"},"lx-the-letter-what-she-didnt-write-hc":{"sku":"lx-the-letter-what-she-didnt-write-hc","title":"What She Didn't Write","price":31.99,"cover":"covers/the-letter-what-she-didnt-write.jpg","vol":"Book 06","format":"hardcover"},"lx-the-letter-airmail":{"sku":"lx-the-letter-airmail","title":"Airmail","price":12.99,"cover":"covers/the-letter-airmail.jpg","vol":"Book 07","format":"ebook"},"lx-the-letter-airmail-pb":{"sku":"lx-the-letter-airmail-pb","title":"Airmail","price":22.99,"cover":"covers/the-letter-airmail.jpg","vol":"Book 07","format":"paperback"},"lx-the-letter-airmail-hc":{"sku":"lx-the-letter-airmail-hc","title":"Airmail","price":31.99,"cover":"covers/the-letter-airmail.jpg","vol":"Book 07","format":"hardcover"},"lx-the-letter-the-delay":{"sku":"lx-the-letter-the-delay","title":"The Delay","price":12.99,"cover":"covers/the-letter-the-delay.jpg","vol":"Book 08","format":"ebook"},"lx-the-letter-the-delay-pb":{"sku":"lx-the-letter-the-delay-pb","title":"The Delay","price":22.99,"cover":"covers/the-letter-the-delay.jpg","vol":"Book 08","format":"paperback"},"lx-the-letter-the-delay-hc":{"sku":"lx-the-letter-the-delay-hc","title":"The Delay","price":31.99,"cover":"covers/the-letter-the-delay.jpg","vol":"Book 08","format":"hardcover"},"lx-the-letter-reading-aloud":{"sku":"lx-the-letter-reading-aloud","title":"Reading Aloud","price":12.99,"cover":"covers/the-letter-reading-aloud.jpg","vol":"Book 09","format":"ebook"},"lx-the-letter-reading-aloud-pb":{"sku":"lx-the-letter-reading-aloud-pb","title":"Reading Aloud","price":22.99,"cover":"covers/the-letter-reading-aloud.jpg","vol":"Book 09","format":"paperback"},"lx-the-letter-reading-aloud-hc":{"sku":"lx-the-letter-reading-aloud-hc","title":"Reading Aloud","price":31.99,"cover":"covers/the-letter-reading-aloud.jpg","vol":"Book 09","format":"hardcover"},"lx-the-letter-the-address":{"sku":"lx-the-letter-the-address","title":"The Address","price":12.99,"cover":"covers/the-letter-the-address.jpg","vol":"Book 10","format":"ebook"},"lx-the-letter-the-address-pb":{"sku":"lx-the-letter-the-address-pb","title":"The Address","price":22.99,"cover":"covers/the-letter-the-address.jpg","vol":"Book 10","format":"paperback"},"lx-the-letter-the-address-hc":{"sku":"lx-the-letter-the-address-hc","title":"The Address","price":31.99,"cover":"covers/the-letter-the-address.jpg","vol":"Book 10","format":"hardcover"},"lx-the-mirror-reflection":{"sku":"lx-the-mirror-reflection","title":"Reflection","price":12.99,"cover":"covers/the-mirror-reflection.jpg","vol":"Book 01","format":"ebook"},"lx-the-mirror-reflection-pb":{"sku":"lx-the-mirror-reflection-pb","title":"Reflection","price":22.99,"cover":"covers/the-mirror-reflection.jpg","vol":"Book 01","format":"paperback"},"lx-the-mirror-reflection-hc":{"sku":"lx-the-mirror-reflection-hc","title":"Reflection","price":31.99,"cover":"covers/the-mirror-reflection.jpg","vol":"Book 01","format":"hardcover"},"lx-the-mirror-the-dress":{"sku":"lx-the-mirror-the-dress","title":"The Dress","price":12.99,"cover":"covers/the-mirror-the-dress.jpg","vol":"Book 02","format":"ebook"},"lx-the-mirror-the-dress-pb":{"sku":"lx-the-mirror-the-dress-pb","title":"The Dress","price":22.99,"cover":"covers/the-mirror-the-dress.jpg","vol":"Book 02","format":"paperback"},"lx-the-mirror-the-dress-hc":{"sku":"lx-the-mirror-the-dress-hc","title":"The Dress","price":31.99,"cover":"covers/the-mirror-the-dress.jpg","vol":"Book 02","format":"hardcover"},"lx-the-mirror-alone":{"sku":"lx-the-mirror-alone","title":"Alone","price":12.99,"cover":"covers/the-mirror-alone.jpg","vol":"Book 03","format":"ebook"},"lx-the-mirror-alone-pb":{"sku":"lx-the-mirror-alone-pb","title":"Alone","price":22.99,"cover":"covers/the-mirror-alone.jpg","vol":"Book 03","format":"paperback"},"lx-the-mirror-alone-hc":{"sku":"lx-the-mirror-alone-hc","title":"Alone","price":31.99,"cover":"covers/the-mirror-alone.jpg","vol":"Book 03","format":"hardcover"},"lx-the-mirror-the-journal":{"sku":"lx-the-mirror-the-journal","title":"The Journal","price":12.99,"cover":"covers/the-mirror-the-journal.jpg","vol":"Book 04","format":"ebook"},"lx-the-mirror-the-journal-pb":{"sku":"lx-the-mirror-the-journal-pb","title":"The Journal","price":22.99,"cover":"covers/the-mirror-the-journal.jpg","vol":"Book 04","format":"paperback"},"lx-the-mirror-the-journal-hc":{"sku":"lx-the-mirror-the-journal-hc","title":"The Journal","price":31.99,"cover":"covers/the-mirror-the-journal.jpg","vol":"Book 04","format":"hardcover"},"lx-the-mirror-other-women":{"sku":"lx-the-mirror-other-women","title":"Other Women","price":12.99,"cover":"covers/the-mirror-other-women.jpg","vol":"Book 05","format":"ebook"},"lx-the-mirror-other-women-pb":{"sku":"lx-the-mirror-other-women-pb","title":"Other Women","price":22.99,"cover":"covers/the-mirror-other-women.jpg","vol":"Book 05","format":"paperback"},"lx-the-mirror-other-women-hc":{"sku":"lx-the-mirror-other-women-hc","title":"Other Women","price":31.99,"cover":"covers/the-mirror-other-women.jpg","vol":"Book 05","format":"hardcover"},"lx-the-mirror-the-body":{"sku":"lx-the-mirror-the-body","title":"The Body","price":12.99,"cover":"covers/the-mirror-the-body.jpg","vol":"Book 06","format":"ebook"},"lx-the-mirror-the-body-pb":{"sku":"lx-the-mirror-the-body-pb","title":"The Body","price":22.99,"cover":"covers/the-mirror-the-body.jpg","vol":"Book 06","format":"paperback"},"lx-the-mirror-the-body-hc":{"sku":"lx-the-mirror-the-body-hc","title":"The Body","price":31.99,"cover":"covers/the-mirror-the-body.jpg","vol":"Book 06","format":"hardcover"},"lx-the-mirror-choosing":{"sku":"lx-the-mirror-choosing","title":"Choosing","price":12.99,"cover":"covers/the-mirror-choosing.jpg","vol":"Book 07","format":"ebook"},"lx-the-mirror-choosing-pb":{"sku":"lx-the-mirror-choosing-pb","title":"Choosing","price":22.99,"cover":"covers/the-mirror-choosing.jpg","vol":"Book 07","format":"paperback"},"lx-the-mirror-choosing-hc":{"sku":"lx-the-mirror-choosing-hc","title":"Choosing","price":31.99,"cover":"covers/the-mirror-choosing.jpg","vol":"Book 07","format":"hardcover"},"lx-the-mirror-no-one-watching":{"sku":"lx-the-mirror-no-one-watching","title":"No One Watching","price":12.99,"cover":"covers/the-mirror-no-one-watching.jpg","vol":"Book 08","format":"ebook"},"lx-the-mirror-no-one-watching-pb":{"sku":"lx-the-mirror-no-one-watching-pb","title":"No One Watching","price":22.99,"cover":"covers/the-mirror-no-one-watching.jpg","vol":"Book 08","format":"paperback"},"lx-the-mirror-no-one-watching-hc":{"sku":"lx-the-mirror-no-one-watching-hc","title":"No One Watching","price":31.99,"cover":"covers/the-mirror-no-one-watching.jpg","vol":"Book 08","format":"hardcover"},"lx-the-mirror-recognition":{"sku":"lx-the-mirror-recognition","title":"Recognition","price":12.99,"cover":"covers/the-mirror-recognition.jpg","vol":"Book 09","format":"ebook"},"lx-the-mirror-recognition-pb":{"sku":"lx-the-mirror-recognition-pb","title":"Recognition","price":22.99,"cover":"covers/the-mirror-recognition.jpg","vol":"Book 09","format":"paperback"},"lx-the-mirror-recognition-hc":{"sku":"lx-the-mirror-recognition-hc","title":"Recognition","price":31.99,"cover":"covers/the-mirror-recognition.jpg","vol":"Book 09","format":"hardcover"},"lx-the-mirror-hers":{"sku":"lx-the-mirror-hers","title":"Hers","price":12.99,"cover":"covers/the-mirror-hers.jpg","vol":"Book 10","format":"ebook"},"lx-the-mirror-hers-pb":{"sku":"lx-the-mirror-hers-pb","title":"Hers","price":22.99,"cover":"covers/the-mirror-hers.jpg","vol":"Book 10","format":"paperback"},"lx-the-mirror-hers-hc":{"sku":"lx-the-mirror-hers-hc","title":"Hers","price":31.99,"cover":"covers/the-mirror-hers.jpg","vol":"Book 10","format":"hardcover"},"lx-the-debt-what-she-owed":{"sku":"lx-the-debt-what-she-owed","title":"What She Owed","price":12.99,"cover":"covers/the-debt-what-she-owed.jpg","vol":"Book 01","format":"ebook"},"lx-the-debt-what-she-owed-pb":{"sku":"lx-the-debt-what-she-owed-pb","title":"What She Owed","price":22.99,"cover":"covers/the-debt-what-she-owed.jpg","vol":"Book 01","format":"paperback"},"lx-the-debt-what-she-owed-hc":{"sku":"lx-the-debt-what-she-owed-hc","title":"What She Owed","price":31.99,"cover":"covers/the-debt-what-she-owed.jpg","vol":"Book 01","format":"hardcover"},"lx-the-debt-the-favor":{"sku":"lx-the-debt-the-favor","title":"The Favor","price":12.99,"cover":"covers/the-debt-the-favor.jpg","vol":"Book 02","format":"ebook"},"lx-the-debt-the-favor-pb":{"sku":"lx-the-debt-the-favor-pb","title":"The Favor","price":22.99,"cover":"covers/the-debt-the-favor.jpg","vol":"Book 02","format":"paperback"},"lx-the-debt-the-favor-hc":{"sku":"lx-the-debt-the-favor-hc","title":"The Favor","price":31.99,"cover":"covers/the-debt-the-favor.jpg","vol":"Book 02","format":"hardcover"},"lx-the-debt-family-money":{"sku":"lx-the-debt-family-money","title":"Family Money","price":12.99,"cover":"covers/the-debt-family-money.jpg","vol":"Book 03","format":"ebook"},"lx-the-debt-family-money-pb":{"sku":"lx-the-debt-family-money-pb","title":"Family Money","price":22.99,"cover":"covers/the-debt-family-money.jpg","vol":"Book 03","format":"paperback"},"lx-the-debt-family-money-hc":{"sku":"lx-the-debt-family-money-hc","title":"Family Money","price":31.99,"cover":"covers/the-debt-family-money.jpg","vol":"Book 03","format":"hardcover"},"lx-the-debt-the-promise":{"sku":"lx-the-debt-the-promise","title":"The Promise","price":12.99,"cover":"covers/the-debt-the-promise.jpg","vol":"Book 04","format":"ebook"},"lx-the-debt-the-promise-pb":{"sku":"lx-the-debt-the-promise-pb","title":"The Promise","price":22.99,"cover":"covers/the-debt-the-promise.jpg","vol":"Book 04","format":"paperback"},"lx-the-debt-the-promise-hc":{"sku":"lx-the-debt-the-promise-hc","title":"The Promise","price":31.99,"cover":"covers/the-debt-the-promise.jpg","vol":"Book 04","format":"hardcover"},"lx-the-debt-interest":{"sku":"lx-the-debt-interest","title":"Interest","price":12.99,"cover":"covers/the-debt-interest.jpg","vol":"Book 05","format":"ebook"},"lx-the-debt-interest-pb":{"sku":"lx-the-debt-interest-pb","title":"Interest","price":22.99,"cover":"covers/the-debt-interest.jpg","vol":"Book 05","format":"paperback"},"lx-the-debt-interest-hc":{"sku":"lx-the-debt-interest-hc","title":"Interest","price":31.99,"cover":"covers/the-debt-interest.jpg","vol":"Book 05","format":"hardcover"},"lx-the-debt-the-ledger":{"sku":"lx-the-debt-the-ledger","title":"The Ledger","price":12.99,"cover":"covers/the-debt-the-ledger.jpg","vol":"Book 06","format":"ebook"},"lx-the-debt-the-ledger-pb":{"sku":"lx-the-debt-the-ledger-pb","title":"The Ledger","price":22.99,"cover":"covers/the-debt-the-ledger.jpg","vol":"Book 06","format":"paperback"},"lx-the-debt-the-ledger-hc":{"sku":"lx-the-debt-the-ledger-hc","title":"The Ledger","price":31.99,"cover":"covers/the-debt-the-ledger.jpg","vol":"Book 06","format":"hardcover"},"lx-the-debt-enough":{"sku":"lx-the-debt-enough","title":"Enough","price":12.99,"cover":"covers/the-debt-enough.jpg","vol":"Book 07","format":"ebook"},"lx-the-debt-enough-pb":{"sku":"lx-the-debt-enough-pb","title":"Enough","price":22.99,"cover":"covers/the-debt-enough.jpg","vol":"Book 07","format":"paperback"},"lx-the-debt-enough-hc":{"sku":"lx-the-debt-enough-hc","title":"Enough","price":31.99,"cover":"covers/the-debt-enough.jpg","vol":"Book 07","format":"hardcover"},"lx-the-debt-the-refusal":{"sku":"lx-the-debt-the-refusal","title":"The Refusal","price":12.99,"cover":"covers/the-debt-the-refusal.jpg","vol":"Book 08","format":"ebook"},"lx-the-debt-the-refusal-pb":{"sku":"lx-the-debt-the-refusal-pb","title":"The Refusal","price":22.99,"cover":"covers/the-debt-the-refusal.jpg","vol":"Book 08","format":"paperback"},"lx-the-debt-the-refusal-hc":{"sku":"lx-the-debt-the-refusal-hc","title":"The Refusal","price":31.99,"cover":"covers/the-debt-the-refusal.jpg","vol":"Book 08","format":"hardcover"},"lx-the-debt-release":{"sku":"lx-the-debt-release","title":"Release","price":12.99,"cover":"covers/the-debt-release.jpg","vol":"Book 09","format":"ebook"},"lx-the-debt-release-pb":{"sku":"lx-the-debt-release-pb","title":"Release","price":22.99,"cover":"covers/the-debt-release.jpg","vol":"Book 09","format":"paperback"},"lx-the-debt-release-hc":{"sku":"lx-the-debt-release-hc","title":"Release","price":31.99,"cover":"covers/the-debt-release.jpg","vol":"Book 09","format":"hardcover"},"lx-the-debt-free":{"sku":"lx-the-debt-free","title":"Free","price":12.99,"cover":"covers/the-debt-free.jpg","vol":"Book 10","format":"ebook"},"lx-the-debt-free-pb":{"sku":"lx-the-debt-free-pb","title":"Free","price":22.99,"cover":"covers/the-debt-free.jpg","vol":"Book 10","format":"paperback"},"lx-the-debt-free-hc":{"sku":"lx-the-debt-free-hc","title":"Free","price":31.99,"cover":"covers/the-debt-free.jpg","vol":"Book 10","format":"hardcover"},"lx-the-storm-warning":{"sku":"lx-the-storm-warning","title":"Warning","price":12.99,"cover":"covers/the-storm-warning.jpg","vol":"Book 01","format":"ebook"},"lx-the-storm-warning-pb":{"sku":"lx-the-storm-warning-pb","title":"Warning","price":22.99,"cover":"covers/the-storm-warning.jpg","vol":"Book 01","format":"paperback"},"lx-the-storm-warning-hc":{"sku":"lx-the-storm-warning-hc","title":"Warning","price":31.99,"cover":"covers/the-storm-warning.jpg","vol":"Book 01","format":"hardcover"},"lx-the-storm-the-night-it-hit":{"sku":"lx-the-storm-the-night-it-hit","title":"The Night It Hit","price":12.99,"cover":"covers/the-storm-the-night-it-hit.jpg","vol":"Book 02","format":"ebook"},"lx-the-storm-the-night-it-hit-pb":{"sku":"lx-the-storm-the-night-it-hit-pb","title":"The Night It Hit","price":22.99,"cover":"covers/the-storm-the-night-it-hit.jpg","vol":"Book 02","format":"paperback"},"lx-the-storm-the-night-it-hit-hc":{"sku":"lx-the-storm-the-night-it-hit-hc","title":"The Night It Hit","price":31.99,"cover":"covers/the-storm-the-night-it-hit.jpg","vol":"Book 02","format":"hardcover"},"lx-the-storm-shelter":{"sku":"lx-the-storm-shelter","title":"Shelter","price":12.99,"cover":"covers/the-storm-shelter.jpg","vol":"Book 03","format":"ebook"},"lx-the-storm-shelter-pb":{"sku":"lx-the-storm-shelter-pb","title":"Shelter","price":22.99,"cover":"covers/the-storm-shelter.jpg","vol":"Book 03","format":"paperback"},"lx-the-storm-shelter-hc":{"sku":"lx-the-storm-shelter-hc","title":"Shelter","price":31.99,"cover":"covers/the-storm-shelter.jpg","vol":"Book 03","format":"hardcover"},"lx-the-storm-power-out":{"sku":"lx-the-storm-power-out","title":"Power Out","price":12.99,"cover":"covers/the-storm-power-out.jpg","vol":"Book 04","format":"ebook"},"lx-the-storm-power-out-pb":{"sku":"lx-the-storm-power-out-pb","title":"Power Out","price":22.99,"cover":"covers/the-storm-power-out.jpg","vol":"Book 04","format":"paperback"},"lx-the-storm-power-out-hc":{"sku":"lx-the-storm-power-out-hc","title":"Power Out","price":31.99,"cover":"covers/the-storm-power-out.jpg","vol":"Book 04","format":"hardcover"},"lx-the-storm-the-call":{"sku":"lx-the-storm-the-call","title":"The Call","price":12.99,"cover":"covers/the-storm-the-call.jpg","vol":"Book 05","format":"ebook"},"lx-the-storm-the-call-pb":{"sku":"lx-the-storm-the-call-pb","title":"The Call","price":22.99,"cover":"covers/the-storm-the-call.jpg","vol":"Book 05","format":"paperback"},"lx-the-storm-the-call-hc":{"sku":"lx-the-storm-the-call-hc","title":"The Call","price":31.99,"cover":"covers/the-storm-the-call.jpg","vol":"Book 05","format":"hardcover"},"lx-the-storm-what-broke":{"sku":"lx-the-storm-what-broke","title":"What Broke","price":12.99,"cover":"covers/the-storm-what-broke.jpg","vol":"Book 06","format":"ebook"},"lx-the-storm-what-broke-pb":{"sku":"lx-the-storm-what-broke-pb","title":"What Broke","price":22.99,"cover":"covers/the-storm-what-broke.jpg","vol":"Book 06","format":"paperback"},"lx-the-storm-what-broke-hc":{"sku":"lx-the-storm-what-broke-hc","title":"What Broke","price":31.99,"cover":"covers/the-storm-what-broke.jpg","vol":"Book 06","format":"hardcover"},"lx-the-storm-holding":{"sku":"lx-the-storm-holding","title":"Holding","price":12.99,"cover":"covers/the-storm-holding.jpg","vol":"Book 07","format":"ebook"},"lx-the-storm-holding-pb":{"sku":"lx-the-storm-holding-pb","title":"Holding","price":22.99,"cover":"covers/the-storm-holding.jpg","vol":"Book 07","format":"paperback"},"lx-the-storm-holding-hc":{"sku":"lx-the-storm-holding-hc","title":"Holding","price":31.99,"cover":"covers/the-storm-holding.jpg","vol":"Book 07","format":"hardcover"},"lx-the-storm-aftermath":{"sku":"lx-the-storm-aftermath","title":"Aftermath","price":12.99,"cover":"covers/the-storm-aftermath.jpg","vol":"Book 08","format":"ebook"},"lx-the-storm-aftermath-pb":{"sku":"lx-the-storm-aftermath-pb","title":"Aftermath","price":22.99,"cover":"covers/the-storm-aftermath.jpg","vol":"Book 08","format":"paperback"},"lx-the-storm-aftermath-hc":{"sku":"lx-the-storm-aftermath-hc","title":"Aftermath","price":31.99,"cover":"covers/the-storm-aftermath.jpg","vol":"Book 08","format":"hardcover"},"lx-the-storm-clearing":{"sku":"lx-the-storm-clearing","title":"Clearing","price":12.99,"cover":"covers/the-storm-clearing.jpg","vol":"Book 09","format":"ebook"},"lx-the-storm-clearing-pb":{"sku":"lx-the-storm-clearing-pb","title":"Clearing","price":22.99,"cover":"covers/the-storm-clearing.jpg","vol":"Book 09","format":"paperback"},"lx-the-storm-clearing-hc":{"sku":"lx-the-storm-clearing-hc","title":"Clearing","price":31.99,"cover":"covers/the-storm-clearing.jpg","vol":"Book 09","format":"hardcover"},"lx-the-storm-after-the-rain":{"sku":"lx-the-storm-after-the-rain","title":"After the Rain","price":12.99,"cover":"covers/the-storm-after-the-rain.jpg","vol":"Book 10","format":"ebook"},"lx-the-storm-after-the-rain-pb":{"sku":"lx-the-storm-after-the-rain-pb","title":"After the Rain","price":22.99,"cover":"covers/the-storm-after-the-rain.jpg","vol":"Book 10","format":"paperback"},"lx-the-storm-after-the-rain-hc":{"sku":"lx-the-storm-after-the-rain-hc","title":"After the Rain","price":31.99,"cover":"covers/the-storm-after-the-rain.jpg","vol":"Book 10","format":"hardcover"},"lx-the-quiet-end-last-chapter":{"sku":"lx-the-quiet-end-last-chapter","title":"Last Chapter","price":12.99,"cover":"covers/the-quiet-end-last-chapter.jpg","vol":"Book 01","format":"ebook"},"lx-the-quiet-end-last-chapter-pb":{"sku":"lx-the-quiet-end-last-chapter-pb","title":"Last Chapter","price":22.99,"cover":"covers/the-quiet-end-last-chapter.jpg","vol":"Book 01","format":"paperback"},"lx-the-quiet-end-last-chapter-hc":{"sku":"lx-the-quiet-end-last-chapter-hc","title":"Last Chapter","price":31.99,"cover":"covers/the-quiet-end-last-chapter.jpg","vol":"Book 01","format":"hardcover"},"lx-the-quiet-end-the-goodbye":{"sku":"lx-the-quiet-end-the-goodbye","title":"The Goodbye","price":12.99,"cover":"covers/the-quiet-end-the-goodbye.jpg","vol":"Book 02","format":"ebook"},"lx-the-quiet-end-the-goodbye-pb":{"sku":"lx-the-quiet-end-the-goodbye-pb","title":"The Goodbye","price":22.99,"cover":"covers/the-quiet-end-the-goodbye.jpg","vol":"Book 02","format":"paperback"},"lx-the-quiet-end-the-goodbye-hc":{"sku":"lx-the-quiet-end-the-goodbye-hc","title":"The Goodbye","price":31.99,"cover":"covers/the-quiet-end-the-goodbye.jpg","vol":"Book 02","format":"hardcover"},"lx-the-quiet-end-empty-drawers":{"sku":"lx-the-quiet-end-empty-drawers","title":"Empty Drawers","price":12.99,"cover":"covers/the-quiet-end-empty-drawers.jpg","vol":"Book 03","format":"ebook"},"lx-the-quiet-end-empty-drawers-pb":{"sku":"lx-the-quiet-end-empty-drawers-pb","title":"Empty Drawers","price":22.99,"cover":"covers/the-quiet-end-empty-drawers.jpg","vol":"Book 03","format":"paperback"},"lx-the-quiet-end-empty-drawers-hc":{"sku":"lx-the-quiet-end-empty-drawers-hc","title":"Empty Drawers","price":31.99,"cover":"covers/the-quiet-end-empty-drawers.jpg","vol":"Book 03","format":"hardcover"},"lx-the-quiet-end-the-service":{"sku":"lx-the-quiet-end-the-service","title":"The Service","price":12.99,"cover":"covers/the-quiet-end-the-service.jpg","vol":"Book 04","format":"ebook"},"lx-the-quiet-end-the-service-pb":{"sku":"lx-the-quiet-end-the-service-pb","title":"The Service","price":22.99,"cover":"covers/the-quiet-end-the-service.jpg","vol":"Book 04","format":"paperback"},"lx-the-quiet-end-the-service-hc":{"sku":"lx-the-quiet-end-the-service-hc","title":"The Service","price":31.99,"cover":"covers/the-quiet-end-the-service.jpg","vol":"Book 04","format":"hardcover"},"lx-the-quiet-end-what-remains":{"sku":"lx-the-quiet-end-what-remains","title":"What Remains","price":12.99,"cover":"covers/the-quiet-end-what-remains.jpg","vol":"Book 05","format":"ebook"},"lx-the-quiet-end-what-remains-pb":{"sku":"lx-the-quiet-end-what-remains-pb","title":"What Remains","price":22.99,"cover":"covers/the-quiet-end-what-remains.jpg","vol":"Book 05","format":"paperback"},"lx-the-quiet-end-what-remains-hc":{"sku":"lx-the-quiet-end-what-remains-hc","title":"What Remains","price":31.99,"cover":"covers/the-quiet-end-what-remains.jpg","vol":"Book 05","format":"hardcover"},"lx-the-quiet-end-signing":{"sku":"lx-the-quiet-end-signing","title":"Signing","price":12.99,"cover":"covers/the-quiet-end-signing.jpg","vol":"Book 06","format":"ebook"},"lx-the-quiet-end-signing-pb":{"sku":"lx-the-quiet-end-signing-pb","title":"Signing","price":22.99,"cover":"covers/the-quiet-end-signing.jpg","vol":"Book 06","format":"paperback"},"lx-the-quiet-end-signing-hc":{"sku":"lx-the-quiet-end-signing-hc","title":"Signing","price":31.99,"cover":"covers/the-quiet-end-signing.jpg","vol":"Book 06","format":"hardcover"},"lx-the-quiet-end-the-last-visit":{"sku":"lx-the-quiet-end-the-last-visit","title":"The Last Visit","price":12.99,"cover":"covers/the-quiet-end-the-last-visit.jpg","vol":"Book 07","format":"ebook"},"lx-the-quiet-end-the-last-visit-pb":{"sku":"lx-the-quiet-end-the-last-visit-pb","title":"The Last Visit","price":22.99,"cover":"covers/the-quiet-end-the-last-visit.jpg","vol":"Book 07","format":"paperback"},"lx-the-quiet-end-the-last-visit-hc":{"sku":"lx-the-quiet-end-the-last-visit-hc","title":"The Last Visit","price":31.99,"cover":"covers/the-quiet-end-the-last-visit.jpg","vol":"Book 07","format":"hardcover"},"lx-the-quiet-end-silence-after":{"sku":"lx-the-quiet-end-silence-after","title":"Silence After","price":12.99,"cover":"covers/the-quiet-end-silence-after.jpg","vol":"Book 08","format":"ebook"},"lx-the-quiet-end-silence-after-pb":{"sku":"lx-the-quiet-end-silence-after-pb","title":"Silence After","price":22.99,"cover":"covers/the-quiet-end-silence-after.jpg","vol":"Book 08","format":"paperback"},"lx-the-quiet-end-silence-after-hc":{"sku":"lx-the-quiet-end-silence-after-hc","title":"Silence After","price":31.99,"cover":"covers/the-quiet-end-silence-after.jpg","vol":"Book 08","format":"hardcover"},"lx-the-quiet-end-letting":{"sku":"lx-the-quiet-end-letting","title":"Letting","price":12.99,"cover":"covers/the-quiet-end-letting.jpg","vol":"Book 09","format":"ebook"},"lx-the-quiet-end-letting-pb":{"sku":"lx-the-quiet-end-letting-pb","title":"Letting","price":22.99,"cover":"covers/the-quiet-end-letting.jpg","vol":"Book 09","format":"paperback"},"lx-the-quiet-end-letting-hc":{"sku":"lx-the-quiet-end-letting-hc","title":"Letting","price":31.99,"cover":"covers/the-quiet-end-letting.jpg","vol":"Book 09","format":"hardcover"},"lx-the-quiet-end-peace":{"sku":"lx-the-quiet-end-peace","title":"Peace","price":12.99,"cover":"covers/the-quiet-end-peace.jpg","vol":"Book 10","format":"ebook"},"lx-the-quiet-end-peace-pb":{"sku":"lx-the-quiet-end-peace-pb","title":"Peace","price":22.99,"cover":"covers/the-quiet-end-peace.jpg","vol":"Book 10","format":"paperback"},"lx-the-quiet-end-peace-hc":{"sku":"lx-the-quiet-end-peace-hc","title":"Peace","price":31.99,"cover":"covers/the-quiet-end-peace.jpg","vol":"Book 10","format":"hardcover"},"lx-set-complete-library":{"sku":"lx-set-complete-library","title":"The Complete Library","price":499,"cover":"","vol":"One hundred fifty ebooks","format":"ebook"},"lx-set-the-house-set":{"sku":"lx-set-the-house-set","title":"The House, gathered","price":89,"cover":"covers/bundle-complete.jpg","vol":"Ten ebooks","format":"ebook"},"lx-set-the-road-set":{"sku":"lx-set-the-road-set","title":"The Road, gathered","price":89,"cover":"","vol":"Ten ebooks","format":"ebook"},"lx-set-the-city-set":{"sku":"lx-set-the-city-set","title":"The City, gathered","price":89,"cover":"","vol":"Ten ebooks","format":"ebook"},"lx-set-the-return-set":{"sku":"lx-set-the-return-set","title":"The Return, gathered","price":89,"cover":"","vol":"Ten ebooks","format":"ebook"},"lx-set-the-stranger-set":{"sku":"lx-set-the-stranger-set","title":"The Stranger, gathered","price":89,"cover":"","vol":"Ten ebooks","format":"ebook"},"lx-set-the-neighbor-set":{"sku":"lx-set-the-neighbor-set","title":"The Neighbor, gathered","price":89,"cover":"","vol":"Ten ebooks","format":"ebook"},"lx-set-the-boss-set":{"sku":"lx-set-the-boss-set","title":"The Boss, gathered","price":89,"cover":"","vol":"Ten ebooks","format":"ebook"},"lx-set-the-ex-set":{"sku":"lx-set-the-ex-set","title":"The Ex, gathered","price":89,"cover":"","vol":"Ten ebooks","format":"ebook"},"lx-set-the-healer-set":{"sku":"lx-set-the-healer-set","title":"The Healer, gathered","price":89,"cover":"","vol":"Ten ebooks","format":"ebook"},"lx-set-the-season-set":{"sku":"lx-set-the-season-set","title":"The Season, gathered","price":89,"cover":"","vol":"Ten ebooks","format":"ebook"},"lx-set-the-letter-set":{"sku":"lx-set-the-letter-set","title":"The Letter, gathered","price":89,"cover":"","vol":"Ten ebooks","format":"ebook"},"lx-set-the-mirror-set":{"sku":"lx-set-the-mirror-set","title":"The Mirror, gathered","price":89,"cover":"","vol":"Ten ebooks","format":"ebook"},"lx-set-the-debt-set":{"sku":"lx-set-the-debt-set","title":"The Debt, gathered","price":89,"cover":"","vol":"Ten ebooks","format":"ebook"},"lx-set-the-storm-set":{"sku":"lx-set-the-storm-set","title":"The Storm, gathered","price":89,"cover":"","vol":"Ten ebooks","format":"ebook"},"lx-set-the-quiet-end-set":{"sku":"lx-set-the-quiet-end-set","title":"The Quiet End, gathered","price":89,"cover":"","vol":"Ten ebooks","format":"ebook"},"lx-set-the-house-starter":{"sku":"lx-set-the-house-starter","title":"The House Starter Set (Books 01–03)","price":29,"cover":"covers/the-house-relic.jpg?v=20261224b","vol":"Three ebooks","format":"ebook","includes":["lx-01","lx-02","lx-03"]},"wb-starting-over":{"sku":"wb-starting-over","title":"Starting Over (Guided Workbook PDF)","price":8.99,"cover":"workbooks/img/starting-over-cover-450.webp?v=20261231a","vol":"Guided Workbook 1","format":"ebook","delivery":"pdf"},"wb-worthy":{"sku":"wb-worthy","title":"Worthy (Guided Workbook PDF)","price":8.99,"cover":"workbooks/img/worthy-cover-450.webp?v=20261231a","vol":"Guided Workbook 2","format":"ebook","delivery":"pdf"},"wb-through-grief":{"sku":"wb-through-grief","title":"Through Grief (Guided Workbook PDF)","price":8.99,"cover":"workbooks/img/through-grief-cover-450.webp?v=20261231a","vol":"Guided Workbook 3","format":"ebook","delivery":"pdf"},"wb-the-girl-you-were":{"sku":"wb-the-girl-you-were","title":"The Girl You Were (Guided Workbook PDF)","price":8.99,"cover":"workbooks/img/the-girl-you-were-cover-450.webp?v=20261231a","vol":"Guided Workbook 4","format":"ebook","delivery":"pdf"},"wb-awakening":{"sku":"wb-awakening","title":"Awakening (Guided Workbook PDF)","price":8.99,"cover":"workbooks/img/awakening-cover-450.webp?v=20261231a","vol":"Guided Workbook 5","format":"ebook","delivery":"pdf"},"wb-coming-home-to-your-body":{"sku":"wb-coming-home-to-your-body","title":"Coming Home to Your Body (Guided Workbook PDF)","price":8.99,"cover":"workbooks/img/coming-home-to-your-body-cover-450.webp?v=20261231a","vol":"Guided Workbook 6","format":"ebook","delivery":"pdf"},"wb-set-healing-growth":{"sku":"wb-set-healing-growth","title":"Healing & Growth Workbook Collection (All 6 PDFs)","price":39,"cover":"workbooks/img/starting-over-cover-450.webp?v=20261231a","vol":"Six workbook PDFs","format":"ebook","delivery":"pdf"},"bk-walking-back-to-yourself":{"sku":"bk-walking-back-to-yourself","title":"Walking Back to Yourself (Illustrated Companion Book PDF)","price":12.99,"cover":"workbooks/img/walking-back-to-yourself-cover-450.webp?v=20261231a","vol":"Companion Book · 122 Pages","format":"ebook","delivery":"pdf"},"bk-the-healing-paths-guide":{"sku":"bk-the-healing-paths-guide","title":"The Healing Paths Guide (Illustrated Reference Book PDF)","price":12.99,"cover":"workbooks/img/the-healing-paths-guide-cover-450.webp?v=20261231a","vol":"Companion Reference Book · 156 Pages","format":"ebook","delivery":"pdf","author":"Golden Seam Editorial Team","imprint":"Healing & Growth by Golden Seam","url":"workbooks/the-healing-paths-guide/"},"bk-coming-back-to-life":{"sku":"bk-coming-back-to-life","title":"Coming Back to Life (Vitality & Inner Energy Companion PDF)","price":12.99,"cover":"workbooks/img/coming-back-to-life-cover-450.webp?v=20261231a","vol":"Companion Reference & Workbook · 126 Pages","format":"ebook","delivery":"pdf","author":"Golden Seam Editorial Team","imprint":"Healing & Growth by Golden Seam","url":"workbooks/coming-back-to-life/"},"course-rebuilding-in-gold":{"sku":"course-rebuilding-in-gold","title":"Rebuilding in Gold — 6-Week Guided Course (PDF + 6 Audio Meditations)","price":19.99,"cover":"courses/img/rebuilding-in-gold-cover-450.webp?v=20261231a","vol":"Guided Course 1","format":"ebook","delivery":"zip","author":"Golden Seam Healing","imprint":"Healing & Growth by Golden Seam","pages":121,"subtitle":"A Six-Week Guided Course for Women Starting Over After Divorce or a Breakup","url":"courses/rebuilding-in-gold/","status":"published"},"print-poster-mended-more-beautifully":{"sku":"print-poster-mended-more-beautifully","title":"Printable Poster: Mended More Beautifully","price":4.99,"cover":"gifts/img/poster-mended-more-beautifully.jpg?v=20261230gifts","vol":"Printable Poster","format":"ebook","delivery":"zip","url":"gifts/"},"print-poster-even-the-cracks-can-shine":{"sku":"print-poster-even-the-cracks-can-shine","title":"Printable Poster: Even the Cracks Can Shine","price":4.99,"cover":"gifts/img/poster-even-the-cracks-can-shine.jpg?v=20261230gifts","vol":"Printable Poster","format":"ebook","delivery":"zip","url":"gifts/"},"print-poster-begin-again-gently":{"sku":"print-poster-begin-again-gently","title":"Printable Poster: Begin Again, Gently","price":4.99,"cover":"gifts/img/poster-begin-again-gently.jpg?v=20261230gifts","vol":"Printable Poster","format":"ebook","delivery":"zip","url":"gifts/"},"print-card-birthday":{"sku":"print-card-birthday","title":"Printable Greeting Card: Birthday","price":2.99,"cover":"gifts/img/card-birthday.jpg?v=20261230gifts","vol":"Printable Greeting Card","format":"ebook","delivery":"zip","url":"gifts/"},"print-card-thinking-of-you":{"sku":"print-card-thinking-of-you","title":"Printable Greeting Card: Thinking of You","price":2.99,"cover":"gifts/img/card-thinking-of-you.jpg?v=20261230gifts","vol":"Printable Greeting Card","format":"ebook","delivery":"zip","url":"gifts/"},"print-card-sympathy":{"sku":"print-card-sympathy","title":"Printable Greeting Card: Sympathy","price":2.99,"cover":"gifts/img/card-sympathy.jpg?v=20261230gifts","vol":"Printable Greeting Card","format":"ebook","delivery":"zip","url":"gifts/"},"print-card-thank-you":{"sku":"print-card-thank-you","title":"Printable Greeting Card: Thank You","price":2.99,"cover":"gifts/img/card-thank-you.jpg?v=20261230gifts","vol":"Printable Greeting Card","format":"ebook","delivery":"zip","url":"gifts/"},"print-card-new-beginnings":{"sku":"print-card-new-beginnings","title":"Printable Greeting Card: New Beginnings","price":2.99,"cover":"gifts/img/card-new-beginnings.jpg?v=20261230gifts","vol":"Printable Greeting Card","format":"ebook","delivery":"zip","url":"gifts/"},"print-card-encouragement":{"sku":"print-card-encouragement","title":"Printable Greeting Card: Encouragement","price":2.99,"cover":"gifts/img/card-encouragement.jpg?v=20261230gifts","vol":"Printable Greeting Card","format":"ebook","delivery":"zip","url":"gifts/"},"print-poster-set":{"sku":"print-poster-set","title":"Printable Poster Set (All 3 Posters)","price":9.99,"cover":"gifts/img/poster-set.jpg?v=20261230gifts","vol":"Printable Posters","format":"ebook","delivery":"zip","url":"gifts/"},"print-card-set":{"sku":"print-card-set","title":"Printable Greeting Card Set (All 6 Cards)","price":7.99,"cover":"gifts/img/card-set.jpg?v=20261230gifts","vol":"Printable Greeting Cards","format":"ebook","delivery":"zip","url":"gifts/"},"print-poster-card-collection":{"sku":"print-poster-card-collection","title":"Printable Poster & Card Collection (3 Posters + 6 Cards)","price":12.99,"cover":"gifts/img/collection.jpg?v=20261230gifts","vol":"Printable Collection","format":"ebook","delivery":"zip","url":"gifts/"},"gift-card-15":{"sku":"gift-card-15","title":"Golden Seam Digital Gift Card ($15)","price":15.0,"cover":"gifts/img/gift-card.jpg?v=20261230gc","vol":"Digital Gift Card","format":"giftcard","delivery":"giftcard","author":"Golden Seam Healing","imprint":"Healing & Growth by Golden Seam","url":"gifts/#digital-gift-card","status":"published"},"gift-card-25":{"sku":"gift-card-25","title":"Golden Seam Digital Gift Card ($25)","price":25.0,"cover":"gifts/img/gift-card.jpg?v=20261230gc","vol":"Digital Gift Card","format":"giftcard","delivery":"giftcard","author":"Golden Seam Healing","imprint":"Healing & Growth by Golden Seam","url":"gifts/#digital-gift-card","status":"published"},"gift-card-50":{"sku":"gift-card-50","title":"Golden Seam Digital Gift Card ($50)","price":50.0,"cover":"gifts/img/gift-card.jpg?v=20261230gc","vol":"Digital Gift Card","format":"giftcard","delivery":"giftcard","author":"Golden Seam Healing","imprint":"Healing & Growth by Golden Seam","url":"gifts/#digital-gift-card","status":"published"}};
const CART_KEY = "lx_cart";
const money = (n) => "$" + Number(n).toFixed(2);
function escHtml(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function siteRoot() {
  const src = document.querySelector("script[src*='shop.js']")?.getAttribute("src") || "";
  return src.replace(/js\/shop\.js.*$/, "");
}
function cleanCart(raw) {
  const out = {};
  if (!raw) return out;
  let v = raw;
  if (typeof raw === "string") { try { v = JSON.parse(raw); } catch (e) { return out; } }
  if (!v || typeof v !== "object") return out;
  Object.entries(v).forEach(([sku, q]) => { const n = parseInt(q, 10); if (PRODUCTS[sku] && n > 0) out[sku] = n; });
  return out;
}
function loadCart() { try { return cleanCart(localStorage.getItem(CART_KEY)); } catch (e) { return {}; } }
function saveCart(c) {
  let next = c;
  // Keep items unknown to this script version (for example, products added by a later deployment).
  // Clearing the whole cart after a purchase still clears everything.
  if (Object.keys(c).length) {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
      if (raw && typeof raw === "object" && !Array.isArray(raw)) {
        next = Object.assign({}, c);
        Object.entries(raw).forEach(([sku, q]) => {
          const n = parseInt(q, 10);
          if (sku !== "__proto__" && !Object.prototype.hasOwnProperty.call(PRODUCTS, sku) && !Object.prototype.hasOwnProperty.call(next, sku) && n > 0) next[sku] = n;
        });
      }
    } catch (e) {}
  }
  localStorage.setItem(CART_KEY, JSON.stringify(next));
  updateCount();
  if (typeof rememberLocalCart === "function") rememberLocalCart();
}
function addToCart(sku) { if (!PRODUCTS[sku]) return false; const c = loadCart(); c[sku] = (c[sku] || 0) + 1; saveCart(c); return true; }
function setQty(sku, q) { const c = loadCart(); if (q <= 0) delete c[sku]; else c[sku] = q; saveCart(c); }
function count() { return Object.values(loadCart()).reduce((n, q) => n + q, 0); }
function updateCount() { document.querySelectorAll("[data-cart-count]").forEach((el) => { el.textContent = count(); }); }
const PROMO_CODE = "HOUSE10", PROMO_SKU = "lx-set-the-house-set", PROMO_OFF = 10;
function getPromo() { try { return (localStorage.getItem("lx_promo") || "").trim().toUpperCase(); } catch (e) { return ""; } }
function setPromo(code) { try { if (code) localStorage.setItem("lx_promo", code); else localStorage.removeItem("lx_promo"); } catch (e) {} if (typeof rememberLocalCart === "function") rememberLocalCart(); }
function promoDiscount(cart) { return getPromo() === PROMO_CODE && (cart || loadCart())[PROMO_SKU] ? PROMO_OFF : 0; }
// Workbook PDFs (delivery: "pdf") share the ebook checkout flow but are delivered as PDF files.
function isPdf(p) { return !!p && p.delivery === "pdf"; }
function isZip(p) { return !!p && p.delivery === "zip"; }
function cartDeliveryKind(cart) {
  const items = Object.keys(cart || loadCart()).map((sku) => PRODUCTS[sku]).filter(Boolean);
  const zip = items.some(isZip);
  const pdf = items.some(isPdf);
  const epub = items.some((p) => p.format === "ebook" && !isPdf(p) && !isZip(p));
  const kinds = [zip, pdf, epub].filter(Boolean).length;
  if (kinds > 1) return "mixed";
  if (zip) return "zip";
  if (pdf) return "pdf";
  return "epub";
}
function needsShip() { return Object.keys(loadCart()).some((sku) => PRODUCTS[sku] && PRODUCTS[sku].format !== "ebook" && PRODUCTS[sku].format !== "giftcard"); }

// Privacy-friendly first-party event analytics (no cookies, no IP storage, no PII)
function trackEvent(event, meta) {
  try {
    const payload = Object.assign({ event }, meta || {});
    const url = siteRoot() + "pay/track.php";
    const json = JSON.stringify(payload);
    if (navigator.sendBeacon) {
      navigator.sendBeacon(url, new Blob([json], { type: "application/json" }));
    } else {
      fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: json, keepalive: true }).catch(() => {});
    }
  } catch (e) {}
}

// Slide-over Cart Drawer
let drawerTriggerEl = null;
function ensureCartDrawer() {
  if (document.getElementById("cart-drawer")) return;
  const root = siteRoot();
  const backdrop = document.createElement("div");
  backdrop.id = "cart-drawer-backdrop";
  backdrop.className = "cart-drawer-backdrop";
  backdrop.hidden = true;

  const drawer = document.createElement("aside");
  drawer.id = "cart-drawer";
  drawer.className = "cart-drawer";
  drawer.setAttribute("role", "dialog");
  drawer.setAttribute("aria-modal", "true");
  drawer.setAttribute("aria-labelledby", "cart-drawer-title");
  drawer.hidden = true;
  drawer.innerHTML =
    '<div class="cart-drawer-head">' +
      '<div><p class="kicker">Golden Seam</p><h2 id="cart-drawer-title">Your Cart <span class="drawer-count" id="drawer-count">0</span></h2></div>' +
      '<button type="button" class="drawer-close" id="drawer-close-btn" aria-label="Close cart">&times;</button>' +
    '</div>' +
    '<div class="cart-drawer-body" id="drawer-items"></div>' +
    '<div class="cart-drawer-foot">' +
      '<div class="drawer-sub-row"><span>Subtotal</span><strong id="drawer-subtotal">$0.00</strong></div>' +
      '<p class="drawer-ship-note" id="drawer-ship-note">Instant EPUB delivery by email.</p>' +
      '<a class="cta full drawer-checkout" id="drawer-checkout-link" href="' + escHtml(root + "checkout.html") + '">Proceed to Checkout</a>' +
      '<button type="button" class="drawer-continue" id="drawer-continue-btn">Continue Browsing</button>' +
    '</div>';

  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);

  backdrop.addEventListener("click", closeCartDrawer);
  document.getElementById("drawer-close-btn").addEventListener("click", closeCartDrawer);
  document.getElementById("drawer-continue-btn").addEventListener("click", closeCartDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) closeCartDrawer();
  });
}

function renderCartDrawer() {
  ensureCartDrawer();
  const root = siteRoot();
  const itemsEl = document.getElementById("drawer-items");
  const subEl = document.getElementById("drawer-subtotal");
  const countEl = document.getElementById("drawer-count");
  const shipNoteEl = document.getElementById("drawer-ship-note");
  const checkoutLink = document.getElementById("drawer-checkout-link");
  const cart = loadCart();
  const skus = Object.keys(cart);
  const totalQty = count();
  if (countEl) countEl.textContent = String(totalQty);

  if (!skus.length) {
    itemsEl.innerHTML =
      '<div class="drawer-empty">' +
        '<p>Your cart is empty.</p>' +
        '<a class="cta look" href="' + escHtml(root + "shop.html") + '">Explore The House</a>' +
      '</div>';
    if (subEl) subEl.textContent = "$0.00";
    if (shipNoteEl) shipNoteEl.textContent = "Instant delivery by email.";
    if (checkoutLink) checkoutLink.classList.add("is-disabled");
    return;
  }

  if (checkoutLink) checkoutLink.classList.remove("is-disabled");
  itemsEl.innerHTML = skus.map((sku) => {
    const p = PRODUCTS[sku];
    const qty = cart[sku];
    const coverSrc = p.cover ? root + p.cover : "";
    const fmtLabel = p.format === "giftcard" ? "Email + Printable Card" : (p.format === "ebook" ? (isZip(p) ? "Instant ZIP" : (isPdf(p) ? "Instant PDF" : "Instant EPUB")) : (p.format || "Edition"));
    const thumb = coverSrc
      ? '<img class="drawer-thumb" src="' + escHtml(coverSrc) + '" alt="' + escHtml(p.title) + '">'
      : '<div class="drawer-thumb drawer-thumb-fallback" aria-hidden="true">LX</div>';
    return (
      '<div class="drawer-item" data-drawer-sku="' + escHtml(sku) + '">' +
        thumb +
        '<div class="drawer-item-info">' +
          '<div class="drawer-item-meta">' + escHtml(p.vol || "") + (p.vol ? " · " : "") + escHtml(fmtLabel) + '</div>' +
          '<div class="drawer-item-title">' + escHtml(p.title) + '</div>' +
          '<div class="drawer-item-controls">' +
            '<div class="qty">' +
              '<button type="button" data-dqty="-1" aria-label="Decrease quantity">&minus;</button>' +
              '<span>' + qty + '</span>' +
              '<button type="button" data-dqty="1" aria-label="Increase quantity">+</button>' +
            '</div>' +
            '<button type="button" class="drawer-remove" data-dremove>Remove</button>' +
          '</div>' +
        '</div>' +
        '<div class="drawer-item-price">' + money(p.price * qty) + '</div>' +
      '</div>'
    );
  }).join("");

  const sub = skus.reduce((sum, sku) => sum + PRODUCTS[sku].price * cart[sku], 0);
  if (subEl) subEl.textContent = money(sub);
  if (shipNoteEl) {
    shipNoteEl.textContent = needsShip()
      ? "Includes print item (+$5.99 US shipping calculated at checkout)."
      : (cartDeliveryKind(cart) === "pdf"
        ? "Instant PDF delivery to your inbox. Download links stay valid for 14 days."
        : (cartDeliveryKind(cart) === "zip"
          ? "Instant ZIP delivery to your inbox. Download links stay valid for 14 days."
          : (cartDeliveryKind(cart) === "mixed"
            ? "Instant delivery to your inbox: eBooks as EPUB, workbooks as PDF, and the course as a ZIP."
            : "Instant EPUB delivery to your inbox with simple 1-minute Kindle & Apple Books instructions.")));
  }

  itemsEl.querySelectorAll("[data-dqty]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sku = btn.closest("[data-drawer-sku]").getAttribute("data-drawer-sku");
      const delta = parseInt(btn.getAttribute("data-dqty"), 10);
      setQty(sku, (loadCart()[sku] || 0) + delta);
      renderCartDrawer();
      renderCart();
    });
  });
  itemsEl.querySelectorAll("[data-dremove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sku = btn.closest("[data-drawer-sku]").getAttribute("data-drawer-sku");
      setQty(sku, 0);
      renderCartDrawer();
      renderCart();
    });
  });
}

function openCartDrawer() {
  ensureCartDrawer();
  renderCartDrawer();
  drawerTriggerEl = document.activeElement;
  const backdrop = document.getElementById("cart-drawer-backdrop");
  const drawer = document.getElementById("cart-drawer");
  backdrop.hidden = false;
  drawer.hidden = false;
  requestAnimationFrame(() => {
    backdrop.classList.add("is-open");
    drawer.classList.add("is-open");
    document.body.classList.add("drawer-open");
    document.getElementById("drawer-close-btn")?.focus();
  });
}

function closeCartDrawer() {
  const backdrop = document.getElementById("cart-drawer-backdrop");
  const drawer = document.getElementById("cart-drawer");
  if (!drawer || drawer.hidden) return;
  backdrop.classList.remove("is-open");
  drawer.classList.remove("is-open");
  document.body.classList.remove("drawer-open");
  setTimeout(() => {
    backdrop.hidden = true;
    drawer.hidden = true;
    if (drawerTriggerEl && typeof drawerTriggerEl.focus === "function") {
      try { drawerTriggerEl.focus(); } catch (e) {}
    }
  }, 240);
}

// Delegated clicks: add-to-cart, cart nav link, and Lulu outbound tracking
document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  if (addBtn) {
    e.preventDefault();
    const sku = addBtn.getAttribute("data-add");
    if (addToCart(sku)) {
      trackEvent("add_to_cart", { sku });
      const label = addBtn.getAttribute("data-label") || addBtn.textContent;
      addBtn.setAttribute("data-label", label);
      addBtn.textContent = "Added \u2713";
      setTimeout(() => { addBtn.textContent = label; }, 1100);
      openCartDrawer();
    }
    return;
  }

  const cartLink = e.target.closest("a.cart-link");
  if (cartLink && !/\/(cart|checkout)\.html$/i.test(location.pathname)) {
    e.preventDefault();
    openCartDrawer();
    return;
  }

  const luluLink = e.target.closest('a[href*="lulu.com/shop/"], [data-track-lulu]');
  if (luluLink) {
    let slug = luluLink.getAttribute("data-track-lulu") || "";
    if (!slug) {
      const m = (luluLink.getAttribute("href") || "").match(/lulu\.com\/shop\/[^/]+\/([^/]+)/i);
      slug = m ? m[1].toLowerCase() : "lulu";
    }
    trackEvent("lulu_click", { slug });
  }
});

function stemOf(src) {
  const m = String(src || "").match(/covers\/([^/?#]+)/);
  if (!m) return "";
  const file = m[1].split("?")[0];
  if (!/\.jpg$/i.test(file) || /-3d\.jpg$/i.test(file) || file.indexOf("bundle-") === 0) return "";
  return file.replace(/\.jpg$/i, "");
}
function bindCovers() {
  const covers = [];
  document.querySelectorAll(".cover img").forEach((img) => {
    const cover = img.parentElement;
    const stem = stemOf(img.getAttribute("src"));
    if (!stem || !cover || /^the-house-/.test(stem) || img.hasAttribute("data-static-cover")) return;
    covers.push({ img, cover, stem });
  });
  function ensure(item) {
    let video = item.cover.querySelector("video");
    if (!video) {
      video = document.createElement("video");
      video.className = "cover-vid";
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");
      video.preload = "none";
      item.cover.appendChild(video);
    }
    if (video.getAttribute("data-src") !== item.stem) {
      video.src = item.img.src.replace(/covers\/[^/?#]+/, "media/" + item.stem + ".mp4");
      video.setAttribute("data-src", item.stem);
    }
    return video;
  }
  function show(item) {
    const video = ensure(item);
    item.cover.classList.add("is-live");
    const play = video.play();
    if (play && play.catch) play.catch(() => {});
  }
  function hide(item) {
    item.cover.classList.remove("is-live");
    const video = item.cover.querySelector("video");
    if (video) { video.pause(); try { video.currentTime = 0; } catch (e) {} }
  }
  const touch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  if (touch && "IntersectionObserver" in window) {
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const item = covers.find((c) => c.cover === entry.target);
        if (!item) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) show(item);
        else hide(item);
      });
    }, { threshold: [0, 0.6, 0.85] });
    covers.forEach((item) => seen.observe(item.cover));
    return;
  }
  covers.forEach((item) => {
    item.cover.addEventListener("mouseenter", () => show(item));
    item.cover.addEventListener("mouseleave", () => hide(item));
  });
}
function renderCart() {
  const root = document.getElementById("cart-list");
  if (!root) return;
  const cart = loadCart();
  const skus = Object.keys(cart);
  if (!skus.length) {
    root.innerHTML = '<p class="empty">Your cart is empty.</p>';
    const subEl = document.getElementById("cart-subtotal");
    const totEl = document.getElementById("cart-total");
    const shipEl = document.getElementById("cart-ship");
    if (subEl) subEl.textContent = "$0.00";
    if (shipEl) shipEl.textContent = "$0.00";
    if (totEl) totEl.textContent = "$0.00";
    renderPromo(cart);
    return;
  }
  root.innerHTML = skus.map((sku) => {
    const p = PRODUCTS[sku];
    return '<div class="cart-row" data-sku="' + escHtml(sku) + '"><div><div class="vol">' + escHtml(p.vol) + " · " + escHtml(p.format === "giftcard" ? "digital gift card" : (isZip(p) ? "zip" : (isPdf(p) ? "pdf" : p.format))) + '</div><strong>' + escHtml(p.title) + '</strong></div><div class="qty"><button type="button" data-qty="-1">&minus;</button><span>' + cart[sku] + '</span><button type="button" data-qty="1">+</button></div><div>' + money(p.price * cart[sku]) + "</div></div>";
  }).join("");
  const sub = skus.reduce((sum, sku) => sum + PRODUCTS[sku].price * cart[sku], 0);
  const ship = needsShip() ? 5.99 : 0;
  const subEl = document.getElementById("cart-subtotal");
  const totEl = document.getElementById("cart-total");
  const shipEl = document.getElementById("cart-ship");
  const off = promoDiscount(cart);
  if (subEl) subEl.textContent = money(sub);
  if (shipEl) shipEl.textContent = money(ship);
  if (totEl) totEl.textContent = money(sub - off + ship);
  renderPromo(cart);
  root.querySelectorAll("[data-qty]").forEach((btn) => btn.addEventListener("click", () => {
    const sku = btn.closest("[data-sku]").getAttribute("data-sku");
    setQty(sku, (loadCart()[sku] || 0) + parseInt(btn.getAttribute("data-qty"), 10));
    renderCart();
  }));
}

// Inline & footer newsletter opt-in handler
async function submitSubscribeForm(form, statusEl, defaultOkMsg) {
  const emailInput = form.querySelector('input[name="email"]');
  const hpInput = form.querySelector('input[name="website"]');
  const btn = form.querySelector('button[type="submit"]');
  const email = (emailInput?.value || "").trim();
  const website = (hpInput?.value || "").trim();
  const source = form.getAttribute("data-source") || form.id || "site";

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    if (statusEl) {
      statusEl.textContent = "Please enter a valid email address.";
      statusEl.className = "optin-status is-error";
    }
    emailInput?.focus();
    return;
  }

  const origText = btn ? btn.textContent : "";
  if (btn) { btn.disabled = true; btn.textContent = "Sending..."; }
  if (statusEl) { statusEl.textContent = ""; statusEl.className = "optin-status"; }

  try {
    const res = await fetch(siteRoot() + "pay/subscribe.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, website, source })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      throw new Error(data.error || "Something went wrong. Please try again.");
    }
    if (statusEl) {
      statusEl.textContent = data.message || defaultOkMsg;
      statusEl.className = "optin-status is-ok";
    }
    form.reset();
  } catch (err) {
    if (statusEl) {
      statusEl.textContent = err.message || "Could not subscribe right now. Please try again.";
      statusEl.className = "optin-status is-error";
    }
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = origText; }
  }
}

document.getElementById("letter")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const note = document.getElementById("letter-note");
  submitSubscribeForm(e.currentTarget, note, "You are on the list. A letter, when a new room opens.");
});

document.querySelectorAll("form[data-subscribe-form]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const statusEl = form.querySelector(".optin-status");
    submitSubscribeForm(form, statusEl, "You're in! Watch your inbox for your Private Reader's Guide to All 10 Books.");
  });
});

// Sample read engagement tracker (fires once at >=35% scroll or >=15s on page)
function initSampleTracking() {
  let slug = document.body?.getAttribute("data-sample-slug") || "";
  if (!slug) {
    const m = location.pathname.match(/\/samples\/the-house-([a-z0-9-]+)\.html$/i);
    if (m) slug = m[1].toLowerCase();
  }
  if (!slug) return;
  let fired = false;
  function fire() {
    if (fired) return;
    fired = true;
    window.removeEventListener("scroll", onScroll);
    clearTimeout(timer);
    trackEvent("sample_read", { slug });
  }
  function onScroll() {
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    if (window.scrollY / max >= 0.35) fire();
  }
  const timer = setTimeout(fire, 15000);
  window.addEventListener("scroll", onScroll, { passive: true });
}


// Private Reader's Guide open tracker (once per session)
function initGuideOpenTracking() {
  const isGuide = document.body?.getAttribute("data-page") === "readers-guide" || /\/readers-guide\.html$/i.test(location.pathname);
  if (!isGuide) return;
  try {
    const key = "lx_guide_open_tracked";
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    trackEvent("guide_open", { slug: "readers-guide" });
  } catch (e) {}
}

// Welcome email click tracker on any landing page (deduplicated per campaign + path per session)
function initEmailClickTracking() {
  try {
    const params = new URLSearchParams(location.search);
    const medium = (params.get("utm_medium") || "").toLowerCase();
    const source = (params.get("utm_source") || "").toLowerCase();
    const campaign = (params.get("utm_campaign") || "").toLowerCase();
    const content = (params.get("utm_content") || "").toLowerCase();
    if (medium !== "email" && source !== "welcome_email" && !/^welcome_day[025]$/.test(campaign)) return;
    const dedupeKey = "lx_email_click_" + (campaign || source || "email") + "_" + location.pathname;
    if (sessionStorage.getItem(dedupeKey)) return;
    sessionStorage.setItem(dedupeKey, "1");
    const rawSlug = (campaign || source || "email") + (content ? ":" + content : "");
    const slug = rawSlug.replace(/[^a-z0-9_:-]/g, "").slice(0, 96) || "email";
    trackEvent("email_click", { slug });
  } catch (e) {}
}

// Purchase completion tracker on thanks.html (deduplicated via sessionStorage)
function initPurchaseTracking() {
  const isThanks = document.body?.getAttribute("data-page") === "thanks" || /\/thanks\.html$/i.test(location.pathname);
  if (!isThanks) return;
  try {
    const params = new URLSearchParams(location.search);
    const tx = params.get("session_id") || params.get("token") || params.get("order") || "completed";
    const key = "lx_purchase_tracked_" + tx;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    trackEvent("purchase", { slug: "order" });
  } catch (e) {}
}

function payError(message) {
  const err = document.getElementById("pay-error");
  if (!err) return;
  err.hidden = !message;
  err.textContent = message || "";
}
async function startPay(path) {
  payError("");
  const email = (document.getElementById("email")?.value || "").trim();
  const adult = document.getElementById("adult")?.checked;
  if (!email || !adult) { payError("Enter your email and confirm you are 18 or older."); return; }
  if (typeof refreshCartIfChanged === "function" && refreshCartIfChanged()) return;
  const body = { cart: loadCart(), email, adult: true };
  if (getPromo() === PROMO_CODE) body.promo = PROMO_CODE;
  try { sessionStorage.setItem("lx_last_order", JSON.stringify(Object.keys(body.cart))); } catch (e) {}
  if (!Object.keys(body.cart).length) { payError("Your cart is empty."); return; }
  if (needsShip()) {
    body.shipping = {
      name: document.getElementById("name")?.value.trim() || "",
      street1: document.getElementById("street1")?.value.trim() || "",
      city: document.getElementById("city")?.value.trim() || "",
      state_code: document.getElementById("state_code")?.value.trim() || "",
      postcode: document.getElementById("postcode")?.value.trim() || "",
      phone_number: document.getElementById("phone_number")?.value.trim() || "",
      country_code: "US"
    };
    if (!body.shipping.name || !body.shipping.street1 || !body.shipping.city || !body.shipping.state_code || !body.shipping.postcode || !body.shipping.phone_number) {
      payError("A printed book needs a United States address and a phone number.");
      return;
    }
  }
  const button = path.indexOf("paypal") !== -1 ? document.getElementById("btn-paypal") : document.getElementById("btn-stripe");
  if (button) button.disabled = true;
  try {
    const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json();
    if (!res.ok || !data.url) throw new Error(data.error || "Payment could not start.");
    location.href = data.url;
  } catch (err) {
    payError(err.message);
    if (button) button.disabled = false;
  }
}
const pay = document.getElementById("pay-form");
if (pay) {
  const shipBox = document.getElementById("ship-fields");
  if (shipBox) shipBox.hidden = !needsShip();
  document.getElementById("btn-stripe")?.addEventListener("click", () => startPay(siteRoot() + "pay/stripe-checkout.php"));
  document.getElementById("btn-paypal")?.addEventListener("click", () => startPay(siteRoot() + "pay/paypal-create.php"));
}
updateCount();
bindCovers();
renderCart();
initSampleTracking();
initPurchaseTracking();
initThanksUpsell();
initGuideOpenTracking();
initEmailClickTracking();

// Post-purchase bundle upsell on thanks.html: hide if the completed order already had the bundle, then clear the paid cart once
function initThanksUpsell() {
  if (document.body?.getAttribute("data-page") !== "thanks") return;
  try {
    const params = new URLSearchParams(location.search);
    const tx = params.get("session_id") || params.get("token") || params.get("order") || "completed";
    const doneKey = "lx_thanks_cleared_" + tx;
    let bought = [];
    try { bought = JSON.parse(sessionStorage.getItem("lx_last_order") || "[]"); } catch (e) {}
    if (!sessionStorage.getItem(doneKey)) {
      if (!bought.length) bought = Object.keys(loadCart());
      sessionStorage.setItem("lx_last_order", JSON.stringify(bought));
      sessionStorage.setItem(doneKey, "1");
      saveCart({});
    }
    const block = document.getElementById("thanks-upsell");
    if (block && bought.indexOf("lx-set-the-house-set") !== -1) block.hidden = true;
  } catch (e) {}
}


// HOUSE10 promo code on checkout.html ($10 off the Complete 10-Book eBook Set: $89 -> $79)
function renderPromo(cart) {
  const row = document.getElementById("promo-row");
  const note = document.getElementById("promo-note");
  if (!row && !note) return;
  const code = getPromo();
  const off = promoDiscount(cart);
  const amt = document.getElementById("promo-amount");
  if (row) row.hidden = !off;
  if (amt) amt.textContent = "-" + money(off) + " (" + PROMO_CODE + ")";
  if (note) {
    if (code === PROMO_CODE && off) note.textContent = "HOUSE10 applied — your Complete 10-Book eBook Set is $79.00 (was $89.00).";
    else if (code === PROMO_CODE) note.innerHTML = 'HOUSE10 applies to the Complete 10-Book eBook Set ($89 → $79). <button type="button" class="promo-add" data-add="' + PROMO_SKU + '">Add the set</button>';
    else note.textContent = "";
    note.hidden = !note.textContent;
  }
}
function initPromo() {
  const input = document.getElementById("promo");
  try {
    const q = (new URLSearchParams(location.search).get("promo") || "").trim().toUpperCase();
    if (q === PROMO_CODE) setPromo(PROMO_CODE);
  } catch (e) {}
  if (!input) return;
  if (getPromo() === PROMO_CODE) input.value = PROMO_CODE;
  const note = document.getElementById("promo-note");
  const apply = () => {
    const v = input.value.trim().toUpperCase();
    if (!v) { setPromo(""); renderCart(); return; }
    if (v !== PROMO_CODE) { setPromo(""); renderCart(); if (note) { note.textContent = "That code isn't valid."; note.hidden = false; } return; }
    setPromo(PROMO_CODE); input.value = PROMO_CODE; trackEvent("promo_apply", { slug: "house10" }); renderCart();
  };
  document.getElementById("promo-apply")?.addEventListener("click", apply);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); apply(); } });
  renderCart();
}

// First-visit welcome bar (once per visitor; dismissible; never covers text thanks to body padding)
function initWelcomeBar() {
  const path = location.pathname;
  if (!/\/books\/the-house-relic\.html$|\/bundles\/the-house-set\.html$|\/samples\.html$|\/samples\/the-house-[a-z0-9-]+\.html$/i.test(path)) return;
  try { if (localStorage.getItem("lx_welcome_seen")) return; localStorage.setItem("lx_welcome_seen", "1"); } catch (e) { return; }
  const root = siteRoot();
  const bar = document.createElement("div");
  bar.className = "welcome-bar";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "New reader offer");
  bar.innerHTML = '<p>New to Golden Seam? Save $10 on the Complete 10-Book eBook Set ($79 instead of $89) — use code <strong>HOUSE10</strong> at checkout.</p>' +
    '<a class="cta welcome-claim" href="' + escHtml(root + "checkout.html?promo=HOUSE10") + '">Claim $79 Set</a>' +
    '<button type="button" class="welcome-close" aria-label="Dismiss offer">&times;</button>';
  document.body.appendChild(bar);
  document.body.classList.add("has-welcome-bar");
  const close = () => { bar.remove(); document.body.classList.remove("has-welcome-bar"); };
  bar.querySelector(".welcome-close").addEventListener("click", close);
  bar.querySelector(".welcome-claim").addEventListener("click", () => {
    setPromo(PROMO_CODE);
    if (!loadCart()[PROMO_SKU]) addToCart(PROMO_SKU);
    trackEvent("promo_claim", { slug: "house10" });
  });
}
initPromo();
initWelcomeBar();
// BEGIN GOLDEN SEAM CART SYNC
// Keep cart views in sync when the cart changes in another tab or the page is restored.
function cartSnapshot() {
  const cart = loadCart();
  return JSON.stringify([Object.keys(cart).sort().map((sku) => [sku, cart[sku]]), getPromo()]);
}
let observedCartSnapshot = cartSnapshot();
function refreshCartIfChanged() {
  const current = cartSnapshot();
  if (current === observedCartSnapshot) return false;
  observedCartSnapshot = current;
  updateCount();
  renderCart();
  if (document.getElementById("cart-drawer")) renderCartDrawer();
  const shipBox = document.getElementById("ship-fields");
  if (shipBox) shipBox.hidden = !needsShip();
  if (document.getElementById("pay-form")) {
    payError("Your cart was updated. Please review the items and total before paying.");
  }
  return true;
}
function rememberLocalCart() {
  observedCartSnapshot = cartSnapshot();
}
window.addEventListener("storage", (e) => {
  if (e.key === null || e.key === CART_KEY || e.key === "lx_promo") refreshCartIfChanged();
});
window.addEventListener("pageshow", (e) => { if (e.persisted) refreshCartIfChanged(); });
window.addEventListener("focus", refreshCartIfChanged);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") refreshCartIfChanged();
});
// END GOLDEN SEAM CART SYNC

/* === GOLDEN SEAM GIFT CARD MODULE (v20261230gc) === */
(function initGoldenSeamGiftCards() {
  if (window.__gsGiftCardsInit) return;
  window.__gsGiftCardsInit = true;

  let gcState = null; // { code, applied_cents, balance_cents, remaining_after_cents, stripe_due_cents, note }

  function hasGiftCardInCart(cart) {
    const c = cart || loadCart();
    return Object.keys(c).some((sku) => PRODUCTS[sku] && PRODUCTS[sku].format === "giftcard");
  }

  function updateGiftCheckoutUI() {
    const cart = loadCart();
    const hasGc = hasGiftCardInCart(cart);
    const giftFields = document.getElementById("gift-fields");
    if (giftFields) {
      giftFields.hidden = !hasGc;
      const senderInput = document.getElementById("gift-sender");
      if (senderInput) senderInput.required = hasGc;
    }
    const shipBox = document.getElementById("ship-fields");
    if (shipBox) shipBox.hidden = !needsShip();

    const gcRow = document.getElementById("gc-row");
    const gcAmt = document.getElementById("gc-amount");
    const totEl = document.getElementById("cart-total");
    const btnStripe = document.getElementById("btn-stripe");

    const skus = Object.keys(cart);
    const sub = skus.reduce((s, sku) => s + (PRODUCTS[sku] ? PRODUCTS[sku].price * cart[sku] : 0), 0);
    const off = promoDiscount(cart);
    const ship = needsShip() ? 5.99 : 0;
    const baseTotalCents = Math.max(0, Math.round((sub - off + ship) * 100));

    if (gcState && gcState.applied_cents > 0 && !hasGc && skus.length > 0) {
      const applied = Math.min(gcState.applied_cents, baseTotalCents);
      const dueCents = Math.max(0, baseTotalCents - applied);
      if (gcRow) gcRow.hidden = false;
      if (gcAmt) gcAmt.textContent = "-" + money(applied / 100) + " (" + gcState.code + ")";
      if (totEl) totEl.textContent = money(dueCents / 100);
      if (btnStripe) {
        btnStripe.textContent = dueCents === 0
          ? "Complete Order with Gift Card ($0.00)"
          : "Pay " + money(dueCents / 100) + " with card, Apple Pay, or Google Pay";
      }
    } else {
      if (gcRow) gcRow.hidden = true;
      if (totEl) totEl.textContent = money(baseTotalCents / 100);
      if (btnStripe) btnStripe.textContent = "Pay with card, Apple Pay, or Google Pay";
    }
  }

  async function validateGiftCardCode(codeRaw, silent) {
    const note = document.getElementById("gc-note");
    const removeBtn = document.getElementById("gc-remove");
    const code = String(codeRaw || "").trim().toUpperCase();
    if (!code) {
      gcState = null;
      if (removeBtn) removeBtn.hidden = true;
      if (note && !silent) { note.textContent = ""; note.hidden = true; }
      updateGiftCheckoutUI();
      return;
    }
    const cart = loadCart();
    if (!Object.keys(cart).length) {
      gcState = null;
      if (removeBtn) removeBtn.hidden = true;
      updateGiftCheckoutUI();
      return;
    }
    try {
      const payload = { code, cart };
      if (getPromo() === PROMO_CODE) payload.promo = PROMO_CODE;
      const res = await fetch(siteRoot() + "pay/giftcard-validate.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        gcState = null;
        if (removeBtn) removeBtn.hidden = true;
        if (note) {
          note.textContent = data.error || "That gift card code is not valid.";
          note.hidden = false;
        }
        updateGiftCheckoutUI();
        return;
      }
      gcState = data;
      if (removeBtn) removeBtn.hidden = false;
      if (note) {
        note.textContent = data.note || ("Gift card applied: -" + money(data.applied_cents / 100));
        note.hidden = false;
      }
      updateGiftCheckoutUI();
    } catch (e) {
      gcState = null;
      if (removeBtn) removeBtn.hidden = true;
      if (note && !silent) {
        note.textContent = "Could not check that gift card right now. Please try again.";
        note.hidden = false;
      }
      updateGiftCheckoutUI();
    }
  }

  // Override checkout submit to pass gift_meta and gift_card
  const payForm = document.getElementById("pay-form");
  if (payForm) {
    const gcInput = document.getElementById("gift-card-code");
    const gcApply = document.getElementById("gc-apply");
    const gcRemove = document.getElementById("gc-remove");
    const gcNote = document.getElementById("gc-note");

    gcApply?.addEventListener("click", () => validateGiftCardCode(gcInput?.value || "", false));
    gcInput?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); validateGiftCardCode(gcInput.value, false); }
    });
    gcRemove?.addEventListener("click", () => {
      gcState = null;
      if (gcInput) gcInput.value = "";
      if (gcRemove) gcRemove.hidden = true;
      if (gcNote) { gcNote.textContent = ""; gcNote.hidden = true; }
      updateGiftCheckoutUI();
    });

    // Re-sync UI when cart quantities or promo change
    document.getElementById("cart-list")?.addEventListener("click", (e) => {
      if (e.target.closest("[data-qty]")) {
        setTimeout(() => {
          if (gcState && gcState.code) validateGiftCardCode(gcState.code, true);
          else updateGiftCheckoutUI();
        }, 0);
      }
    });
    document.getElementById("promo-apply")?.addEventListener("click", () => {
      setTimeout(() => {
        if (gcState && gcState.code) validateGiftCardCode(gcState.code, true);
        else updateGiftCheckoutUI();
      }, 0);
    });

    // Replace existing btn-stripe listener cleanly by cloning node
    const oldBtn = document.getElementById("btn-stripe");
    if (oldBtn) {
      const btn = oldBtn.cloneNode(true);
      oldBtn.parentNode.replaceChild(btn, oldBtn);
      btn.addEventListener("click", async () => {
        payError("");
        const email = (document.getElementById("email")?.value || "").trim();
        const adult = document.getElementById("adult")?.checked;
        if (!email || !adult) { payError("Enter your email and confirm you are 18 or older."); return; }
        if (typeof refreshCartIfChanged === "function" && refreshCartIfChanged()) {
          if (gcState && gcState.code) validateGiftCardCode(gcState.code, true);
          else updateGiftCheckoutUI();
          return;
        }
        const cart = loadCart();
        if (!Object.keys(cart).length) { payError("Your cart is empty."); return; }
        const body = { cart, email, adult: true };
        if (getPromo() === PROMO_CODE) body.promo = PROMO_CODE;

        if (hasGiftCardInCart(cart)) {
          const sender = (document.getElementById("gift-sender")?.value || "").trim();
          const recipientName = (document.getElementById("gift-recipient-name")?.value || "").trim();
          const recipientEmail = (document.getElementById("gift-recipient-email")?.value || "").trim();
          const message = (document.getElementById("gift-message")?.value || "").trim();
          if (!sender) { payError("Enter the sender name to show on the gift card."); return; }
          body.gift_meta = { sender, recipient_name: recipientName, recipient_email: recipientEmail, message };
        }

        if (!hasGiftCardInCart(cart)) {
          const enteredCode = (document.getElementById("gift-card-code")?.value || "").trim().toUpperCase();
          if (gcState && gcState.code) {
            body.gift_card = gcState.code;
          } else if (enteredCode) {
            body.gift_card = enteredCode;
          }
        }

        if (needsShip()) {
          body.shipping = {
            name: document.getElementById("name")?.value.trim() || "",
            street1: document.getElementById("street1")?.value.trim() || "",
            city: document.getElementById("city")?.value.trim() || "",
            state_code: document.getElementById("state_code")?.value.trim() || "",
            postcode: document.getElementById("postcode")?.value.trim() || "",
            phone_number: document.getElementById("phone_number")?.value.trim() || "",
            country_code: "US"
          };
          if (!body.shipping.name || !body.shipping.street1 || !body.shipping.city || !body.shipping.state_code || !body.shipping.postcode || !body.shipping.phone_number) {
            payError("A printed book needs a United States address and a phone number.");
            return;
          }
        }

        try { sessionStorage.setItem("lx_last_order", JSON.stringify(Object.keys(body.cart))); } catch (e) {}
        btn.disabled = true;
        try {
          const res = await fetch(siteRoot() + "pay/stripe-checkout.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.url) throw new Error(data.error || "Payment could not start.");
          location.href = data.url;
        } catch (err) {
          payError(err.message);
          btn.disabled = false;
        }
      });
    }
    function syncGiftUIOnExternalCartChange() {
      setTimeout(() => {
        if (gcState && gcState.code && !hasGiftCardInCart(loadCart())) {
          validateGiftCardCode(gcState.code, true);
        } else {
          if (hasGiftCardInCart(loadCart())) {
            gcState = null;
            if (gcRemove) gcRemove.hidden = true;
            if (gcNote) { gcNote.textContent = ""; gcNote.hidden = true; }
          }
          updateGiftCheckoutUI();
        }
      }, 0);
    }
    window.addEventListener("storage", (e) => {
      if (e.key === null || e.key === CART_KEY || e.key === "lx_promo") syncGiftUIOnExternalCartChange();
    });
    window.addEventListener("pageshow", (e) => { if (e.persisted) syncGiftUIOnExternalCartChange(); });
    window.addEventListener("focus", syncGiftUIOnExternalCartChange);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") syncGiftUIOnExternalCartChange();
    });
    updateGiftCheckoutUI();
  }

  // Confirmation page: load order status, gift card codes, printable links, and download links
  async function initThanksOrderStatus(attempt) {
    const box = document.getElementById("order-result");
    if (!box) return;
    const params = new URLSearchParams(location.search);
    const orderId = params.get("order") || "";
    const st = params.get("st") || "";
    const sessionId = params.get("session_id") || "";
    if (!orderId || !st) return;

    try {
      const q = "order=" + encodeURIComponent(orderId) + "&st=" + encodeURIComponent(st) + (sessionId ? "&session_id=" + encodeURIComponent(sessionId) : "");
      const res = await fetch(siteRoot() + "pay/order-status.php?" + q, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (data.status === "pending" && (attempt || 0) < 3) {
        box.hidden = false;
        box.innerHTML = '<p class="note">Confirming your payment&hellip;</p>';
        setTimeout(() => initThanksOrderStatus((attempt || 0) + 1), 2500);
        return;
      }
      if (data.status === "payment_review") {
        box.hidden = false;
        box.innerHTML = '<p class="note">We received your payment and are reviewing your order. Please check your email shortly or reply to your receipt if you need help.</p>';
        return;
      }
      if (data.status !== "paid") return;
      try { saveCart({}); setPromo(""); } catch (e) {}

      let html = "";
      if (data.gift_cards && data.gift_cards.length) {
        html += '<div class="gc-issued-list"><h2>Your Digital Gift Card' + (data.gift_cards.length > 1 ? "s" : "") + '</h2>';
        data.gift_cards.forEach((c) => {
          html +=
            '<div class="gc-issued-card">' +
              '<p class="gc-issued-amt"><strong>' + escHtml(c.amount_formatted) + '</strong> &middot; From ' + escHtml(c.sender) + '</p>' +
              '<p class="gc-issued-code">Code: <code>' + escHtml(c.code) + '</code> <button type="button" class="cta look gc-copy-btn" data-copy-code="' + escHtml(c.code) + '">Copy</button></p>' +
              (c.recipient_email ? '<p class="note">Sent to ' + escHtml(c.recipient_email) + ' (copy sent to you).</p>' : '<p class="note">Sent to your email so you can print or forward it.</p>') +
              '<div class="gc-issued-actions">' +
                '<a class="cta" href="' + escHtml(c.view_url) + '" target="_blank" rel="noopener">Open Printable Card</a>' +
                '<a class="cta look" href="' + escHtml(c.pdf_url) + '">Download PDF (7 &times; 4 in)</a>' +
                '<a class="cta look" href="' + escHtml(c.png_url) + '" download>Download PNG</a>' +
              '</div>' +
            '</div>';
        });
        html += '</div>';
      }

      if (data.gift_card_redemption) {
        const r = data.gift_card_redemption;
        html += '<div class="gc-redemption-note"><p><strong>Gift card applied:</strong> ' + escHtml(r.code) + ' (-' + money(r.applied_cents / 100) + ')' +
          (r.remaining_cents != null ? ' &middot; Remaining balance: <strong>' + money(r.remaining_cents / 100) + '</strong>' : '') + '</p></div>';
      }

      if (data.downloads && data.downloads.length) {
        html += '<div class="gc-downloads"><h2>Your Downloads</h2><ul>' +
          data.downloads.map((u, idx) => '<li><a href="' + escHtml(u) + '">Download file ' + (idx + 1) + '</a></li>').join("") +
          '</ul><p class="note">Download links stay valid for 14 days and were also sent to your email.</p></div>';
      }

      if (html) {
        box.innerHTML = html;
        box.hidden = false;
        box.querySelectorAll("[data-copy-code]").forEach((b) => {
          b.addEventListener("click", () => {
            const code = b.getAttribute("data-copy-code");
            if (navigator.clipboard) {
              navigator.clipboard.writeText(code).then(() => { b.textContent = "Copied"; setTimeout(() => { b.textContent = "Copy"; }, 1500); }).catch(() => {});
            }
          });
        });
      }
    } catch (e) {}
  }
  initThanksOrderStatus(0);
})();
/* === END GOLDEN SEAM GIFT CARD MODULE === */
