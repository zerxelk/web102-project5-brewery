# Web Development Project 5 - *Brewery Dashboard*

Submitted by: **Daniel Pramod Bayya**

This web app: displays a searchable, filterable dashboard of brewery data pulled from the Open Brewery DB API, including summary statistics like total brewery count, most common brewery type, and number of unique states represented.

Time spent: **5** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **The site has a dashboard displaying a list of data fetched using an API call**
  - The dashboard should display at least 10 unique items, one per row
  - The dashboard includes at least two features in each row
- [x] **`useEffect` React hook and `async`/`await` are used**
- [x] **The app dashboard includes at least three summary statistics about the data**
  - The app dashboard includes at least three summary statistics about the data, such as:
    - Total number of breweries returned by the API
    - The most common brewery type (e.g., micro, brewpub, large)
    - The number of unique states represented in the data
- [x] **A search bar allows the user to search for an item in the fetched data**
  - The search bar **correctly** filters items in the list, only displaying items matching the search query
  - The list of results dynamically updates as the user types into the search bar
- [x] **An additional filter allows the user to restrict displayed items by specified categories**
  - The filter restricts items in the list using a **different attribute** than the search bar
  - The filter **correctly** filters items in the list, only displaying items matching the filter attribute in the dashboard
  - The dashboard list dynamically updates as the user adjusts the filter

The following **optional** features are implemented:

- [x] Multiple filters can be applied simultaneously
  - The search bar (filters by name) and the type dropdown (filters by brewery_type) combine, so results match both conditions at once
- [x] Filters use different input types
  - A text input for search and a dropdown/select for brewery type
- [ ] The user can enter specific bounds for filter values

The following **additional** features are implemented:

* [x] Custom dark-themed visual design with a brewery/copper color palette and custom typography (Bebas Neue, Work Sans, IBM Plex Mono)
* [x] Color-coded badges for brewery type (e.g. copper/hop/rust tones) to make the list easier to scan at a glance
* [x] Loading and error states while the API request is in flight or if it fails
* [x] Accessibility touches: focus-visible outlines and a `prefers-reduced-motion` media query to respect users' motion settings
* [x] Responsive layout that reflows on smaller screens (stat cards and brewery rows wrap and realign on mobile)

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='https://i.imgur.com/TbSSeGx.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with [Kap](https://getkap.co/).

## Notes

One challenge was deciding which three summary statistics would be most meaningful without duplicating information — I settled on total count, most common brewery type (mode), and unique states, since each uses a different kind of calculation (count, mode, distinct values) and together they give a quick sense of the dataset's size and spread.

Another challenge was combining the search bar and type filter so they work together correctly rather than overriding each other. I used a single `useMemo` that checks both conditions (`matchesSearch && matchesType`) so the list updates correctly no matter which filter changes.

I also spent time on the visual design, building a custom dark theme and color-coded type badges instead of using default styling, which took some extra iteration to get the contrast and spacing right.

## License

    Copyright [2026] [Daniel Pramod Bayya]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.