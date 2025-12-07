const adminRegions = [
  {
    providerUuid: "1ca04e5c-be44-445e-a2c0-c6fe0df76638",
    name: "Berlin",
    urlPart: "berlin",
  },
  {
    providerUuid: "a54bc1a1-b15f-4cff-88e7-f70c356fb64d",
    name: "Hamburg",
    urlPart: "hamburg",
  },
  {
    providerUuid: "419afef6-d3ee-4207-9fdf-478f99db4f95",
    name: "Alb-Donau-Kreis",
    urlPart: "alb-donau-kreis",
  },
  {
    providerUuid: "aafa77cf-4b5b-4cc9-ae04-c94cfdbcbfae",
    name: "Amberg",
    urlPart: "amberg",
  },
  {
    providerUuid: "3b12a6de-c6a4-4347-8c8d-3d3b76b6d907",
    name: "Ansbach",
    urlPart: "ansbach",
  },
  {
    providerUuid: "5aaa4345-46d8-4396-9b5c-9000b7215b94",
    name: "Aschaffenburg",
    urlPart: "aschaffenburg",
  },
  {
    providerUuid: "289b2577-c9d3-4bcf-ba00-4c516acd5159",
    name: "Augsburg",
    urlPart: "augsburg",
  },
  {
    providerUuid: "1a6e51b8-32ce-4207-822a-a731af37a7dd",
    name: "Baden-Baden",
    urlPart: "baden-baden",
  },
  {
    providerUuid: "92052ee1-b5b5-424a-9aeb-bd1f5aa7f110",
    name: "Bamberg",
    urlPart: "bamberg",
  },
  {
    providerUuid: "d3f34efa-1e93-488f-9b0d-fd0dc414353a",
    name: "Bayreuth",
    urlPart: "bayreuth",
  },
  {
    providerUuid: "692bd475-7a02-4176-9c92-bece937b6db8",
    name: "Bielefeld",
    urlPart: "bielefeld",
  },
  {
    providerUuid: "a387ab13-7849-45f5-b1de-af3e1901c1dc",
    name: "Bochum",
    urlPart: "bochum",
  },
  {
    providerUuid: "d903eb82-0786-45d7-9d90-eacd8f9c522a",
    name: "Bodenseekreis",
    urlPart: "bodenseekreis",
  },
  {
    providerUuid: "a6ed0aa1-b40f-47cb-87c0-bf80434fcd10",
    name: "Bonn",
    urlPart: "bonn",
  },
  {
    providerUuid: "45050b7a-b800-42cd-82fb-457115ce276b",
    name: "Bottrop",
    urlPart: "bottrop",
  },
  {
    providerUuid: "7adc0d11-84f9-49f2-a4a3-9f07041e2426",
    name: "Brandenburg an der Havel",
    urlPart: "brandenburg-an-der-havel",
  },
  {
    providerUuid: "05ff6f66-6c03-4734-bf27-b5833f63918a",
    name: "Braunschweig",
    urlPart: "braunschweig",
  },
  {
    providerUuid: "51a15f9c-51d5-4ed9-ba8c-82c3a7a94a22",
    name: "Bremen",
    urlPart: "bremen-bremen",
  },
  {
    providerUuid: "05519146-6c4c-4203-892f-dddad24d414f",
    name: "Bremerhaven",
    urlPart: "bremerhaven",
  },
  {
    providerUuid: "085bc84b-18f7-4687-bb13-8cc3e0c8861d",
    name: "Burgenlandkreis",
    urlPart: "burgenlandkreis",
  },
  {
    providerUuid: "4c8b36ba-90e5-4e55-8abe-12e35158a328",
    name: "Chemnitz",
    urlPart: "chemnitz",
  },
  {
    providerUuid: "45e7c70f-c974-4b52-aa3e-27077ddd4fcb",
    name: "Coburg",
    urlPart: "coburg",
  },
  {
    providerUuid: "86df73eb-ab5e-4aec-9d76-2157c55a15f5",
    name: "Cottbus",
    urlPart: "cottbus",
  },
  {
    providerUuid: "244f718c-92c1-4bda-8864-f47b8de7e4f2",
    name: "Darmstadt",
    urlPart: "darmstadt",
  },
  {
    providerUuid: "1726c2fe-105b-4bf6-bd56-ec41e59d3d7f",
    name: "Delmenhorst",
    urlPart: "delmenhorst",
  },
  {
    providerUuid: "96bda1c1-2f74-4ca8-bcc4-891d8e63f986",
    name: "Dessau-Roßlau",
    urlPart: "dessau-rosslau",
  },
  {
    providerUuid: "f524d08c-de89-434e-881d-530c20c530df",
    name: "Donnersbergkreis",
    urlPart: "donnersbergkreis",
  },
  {
    providerUuid: "9ce95536-d984-41b6-8dc2-52f8b74c101f",
    name: "Dortmund",
    urlPart: "dortmund",
  },
  {
    providerUuid: "25154624-f8e1-4506-b52e-17616939f446",
    name: "Dresden",
    urlPart: "dresden",
  },
  {
    providerUuid: "29037fcf-29a3-46a9-97d2-afce948adc96",
    name: "Duisburg",
    urlPart: "duisburg",
  },
  {
    providerUuid: "1d3275af-05a3-411b-a8bc-8b15d5674ccc",
    name: "Düsseldorf",
    urlPart: "duesseldorf",
  },
  {
    providerUuid: "44d6c092-7755-4f53-8d07-fa4e9d8bca80",
    name: "Emden",
    urlPart: "emden",
  },
  {
    providerUuid: "04560c39-8066-4ba8-a158-a7731c58dc45",
    name: "Ennepe-Ruhr-Kreis",
    urlPart: "ennepe-ruhr-kreis",
  },
  {
    providerUuid: "a30045ab-42e6-40ae-8739-38ee058a4bca",
    name: "Enzkreis",
    urlPart: "enzkreis",
  },
  {
    providerUuid: "49835778-4979-4aba-8b65-c40374a0aaad",
    name: "Erfurt",
    urlPart: "erfurt",
  },
  {
    providerUuid: "98a72a7b-68dc-42a6-8a49-ecc0f97b992f",
    name: "Erlangen",
    urlPart: "erlangen",
  },
  {
    providerUuid: "00694824-930a-493c-80c8-97461895b1a5",
    name: "Erzgebirgskreis",
    urlPart: "erzgebirgskreis",
  },
  {
    providerUuid: "a9f2c530-0aa1-4fb9-8e6f-37508c2691c1",
    name: "Essen",
    urlPart: "essen",
  },
  {
    providerUuid: "ea8474f3-b3c7-4bbb-9ad1-7d1c1ee37051",
    name: "Flensburg",
    urlPart: "flensburg",
  },
  {
    providerUuid: "c23213dd-9b77-449f-bd5b-38455bc3c8c4",
    name: "Frankenthal (Pfalz)",
    urlPart: "frankenthal-pfalz",
  },
  {
    providerUuid: "6f839935-9a80-4155-b0e4-0690edfb638e",
    name: "Frankfurt am Main",
    urlPart: "frankfurt-am-main",
  },
  {
    providerUuid: "eba33bb1-a6ad-46b2-b79d-620cb8ed6bbe",
    name: "Frankfurt (Oder)",
    urlPart: "frankfurt-oder",
  },
  {
    providerUuid: "96ccb2a1-d337-4937-8338-2d1bc001bb53",
    name: "Freiburg im Breisgau",
    urlPart: "freiburg-im-breisgau",
  },
  {
    providerUuid: "8c605bab-3b77-41de-9246-b3f743ca398d",
    name: "Fürth",
    urlPart: "fuerth-bayern",
  },
  {
    providerUuid: "fe4fe6c3-c766-4ae6-828c-289af8404471",
    name: "Gelsenkirchen",
    urlPart: "gelsenkirchen",
  },
  {
    providerUuid: "bc1c4e68-386b-4968-aba6-14beeda150fc",
    name: "Gera",
    urlPart: "gera",
  },
  {
    providerUuid: "dd3121b4-3b51-49ad-bbb2-806f3a8f9c15",
    name: "Hagen",
    urlPart: "hagen-nordrhein-westfalen",
  },
  {
    providerUuid: "c0f3f5ca-d3a3-494c-a28d-1e6ad010227d",
    name: "Halle (Saale)",
    urlPart: "halle-saale",
  },
  {
    providerUuid: "04e5bc7d-588d-4c77-9663-3b0b39431797",
    name: "Hamm",
    urlPart: "hamm",
  },
  {
    providerUuid: "43dca12e-d45d-4712-96d9-4b909cb939bc",
    name: "Heidekreis",
    urlPart: "heidekreis",
  },
  {
    providerUuid: "80fa4efd-0563-4328-b5fa-8eee0c6131aa",
    name: "Heidelberg",
    urlPart: "heidelberg",
  },
  {
    providerUuid: "d3d74c85-b145-447d-8453-a0e9fa8b879c",
    name: "Heilbronn",
    urlPart: "heilbronn",
  },
  {
    providerUuid: "ae299aec-d3a7-4f46-b9ef-61e54e7a4f07",
    name: "Herne",
    urlPart: "herne",
  },
  {
    providerUuid: "527268ee-ce39-4698-8705-475e6f28018e",
    name: "Hochsauerlandkreis",
    urlPart: "hochsauerlandkreis",
  },
  {
    providerUuid: "84a2f8e8-4bb0-45df-9699-ee6652ac219c",
    name: "Hochtaunuskreis",
    urlPart: "hochtaunuskreis",
  },
  {
    providerUuid: "52ccb058-9707-4163-9175-995aeb5cbe3d",
    name: "Hof",
    urlPart: "hof-bayern",
  },
  {
    providerUuid: "489aecc2-fd94-495a-b1c7-1499f5d32b71",
    name: "Hohenlohekreis",
    urlPart: "hohenlohekreis",
  },
  {
    providerUuid: "b9046717-a43a-4a77-881a-f986fd5eb231",
    name: "Ilm-Kreis",
    urlPart: "ilm-kreis",
  },
  {
    providerUuid: "ef36c69d-054d-43e0-bec8-4b91e043ca35",
    name: "Ingolstadt",
    urlPart: "ingolstadt",
  },
  {
    providerUuid: "420ea753-e0fa-4f2b-b7a7-ee1013be7512",
    name: "Jena",
    urlPart: "jena",
  },
  {
    providerUuid: "00e801d1-2876-4a5d-91fc-dd1b218d7aed",
    name: "Kaiserslautern",
    urlPart: "kaiserslautern",
  },
  {
    providerUuid: "2aa88334-5630-4244-a014-d4be26c3c5b0",
    name: "Karlsruhe",
    urlPart: "karlsruhe",
  },
  {
    providerUuid: "9a793a4b-eda1-4b3d-b4f4-39ea4a601ca6",
    name: "Kassel",
    urlPart: "kassel",
  },
  {
    providerUuid: "5f01d2d2-a514-490b-b410-0f83aa778b40",
    name: "Kaufbeuren",
    urlPart: "kaufbeuren",
  },
  {
    providerUuid: "7b92ca4f-d795-4399-ba45-6f8b89fc823b",
    name: "Kempten (Allgäu)",
    urlPart: "kempten-allgaeu",
  },
  {
    providerUuid: "2e005604-c59a-4caa-bdb5-6c0d23b1dc29",
    name: "Kiel",
    urlPart: "kiel",
  },
  {
    providerUuid: "83dc370a-0f70-4038-b46f-ea4b89a372de",
    name: "Koblenz",
    urlPart: "koblenz",
  },
  {
    providerUuid: "460a7eca-9882-4390-885b-1aa8f05632be",
    name: "Köln",
    urlPart: "koeln",
  },
  {
    providerUuid: "fa0b39cd-901d-4c16-951a-7d62853e04d1",
    name: "Krefeld",
    urlPart: "krefeld",
  },
  {
    providerUuid: "12ab55b5-6cc0-4065-959e-b3a331ee5757",
    name: "Kreis Borken",
    urlPart: "kreis-borken",
  },
  {
    providerUuid: "1e4cb5b6-eb18-41b4-b43e-40b610452e00",
    name: "Kreis Coesfeld",
    urlPart: "kreis-coesfeld",
  },
  {
    providerUuid: "557aec9f-9751-47be-a83d-2c9fcadff43e",
    name: "Kreis Dithmarschen",
    urlPart: "kreis-dithmarschen",
  },
  {
    providerUuid: "ce6b6d5a-d0c4-45f2-9584-4804ad4e19f7",
    name: "Kreis Düren",
    urlPart: "kreis-dueren",
  },
  {
    providerUuid: "769f04f7-125f-455b-a9a0-8d30417b5d73",
    name: "Kreis Euskirchen",
    urlPart: "kreis-euskirchen",
  },
  {
    providerUuid: "0e07b0bb-203a-4806-9521-46c38178d4dc",
    name: "Kreis Gütersloh",
    urlPart: "kreis-guetersloh",
  },
  {
    providerUuid: "fa09d0dd-566c-4292-85d3-5d627106638c",
    name: "Kreis Heinsberg",
    urlPart: "kreis-heinsberg",
  },
  {
    providerUuid: "69f7aa04-08f3-45de-b065-194067ac535f",
    name: "Kreis Herford",
    urlPart: "kreis-herford",
  },
  {
    providerUuid: "d920cea1-16e6-4763-bea4-a351f647cc88",
    name: "Kreis Herzogtum Lauenburg",
    urlPart: "kreis-herzogtum-lauenburg",
  },
  {
    providerUuid: "e4955eb3-ecd2-4e1b-9579-70f3a3dbae74",
    name: "Kreis Höxter",
    urlPart: "kreis-hoexter",
  },
  {
    providerUuid: "713fb146-42f5-46b7-acb8-f197bc8f25ef",
    name: "Kreis Kleve",
    urlPart: "kreis-kleve",
  },
  {
    providerUuid: "280ee186-cbf1-4451-8ff1-746234183eee",
    name: "Kreis Lippe",
    urlPart: "kreis-lippe",
  },
  {
    providerUuid: "3f94c9ca-c260-4ea2-adad-9d7d443e89a9",
    name: "Kreis Mettmann",
    urlPart: "kreis-mettmann",
  },
  {
    providerUuid: "d4ce1359-06ee-4fc5-acae-750982543829",
    name: "Kreis Minden-Lübbecke",
    urlPart: "kreis-minden-luebbecke",
  },
  {
    providerUuid: "14db102b-6bde-4f7c-97ef-c7f8b692370d",
    name: "Kreis Nordfriesland",
    urlPart: "kreis-nordfriesland",
  },
  {
    providerUuid: "9a071bb9-0dfe-4c41-a9af-e4521de03990",
    name: "Kreis Olpe",
    urlPart: "kreis-olpe",
  },
  {
    providerUuid: "bd7670e9-7f89-4c7d-9869-6032fbec8289",
    name: "Kreis Ostholstein",
    urlPart: "kreis-ostholstein",
  },
  {
    providerUuid: "d6312158-37f5-4d65-8028-a5bb3c1e5350",
    name: "Kreis Paderborn",
    urlPart: "kreis-paderborn",
  },
  {
    providerUuid: "b014073d-01a8-45cb-bfd5-7ee8dce3d424",
    name: "Kreis Pinneberg",
    urlPart: "kreis-pinneberg",
  },
  {
    providerUuid: "997910c0-8697-47f0-a97d-70df5a698499",
    name: "Kreis Plön",
    urlPart: "kreis-ploen",
  },
  {
    providerUuid: "9b97828d-b7f0-4cff-b000-102f41cb5d8d",
    name: "Kreis Recklinghausen",
    urlPart: "kreis-recklinghausen",
  },
  {
    providerUuid: "402c45f6-5c1c-4f8a-babd-14b87cc5a1fa",
    name: "Kreis Rendsburg-Eckernförde",
    urlPart: "kreis-rendsburg-eckernfoerde",
  },
  {
    providerUuid: "385c17dc-4f33-4414-bb25-9119724f82e7",
    name: "Kreis Rhein-Kreis Neuss",
    urlPart: "kreis-rhein-kreis-neuss",
  },
  {
    providerUuid: "51ce70fb-5569-4a4e-974c-f9b15e1b9282",
    name: "Kreis Schleswig-Flensburg",
    urlPart: "kreis-schleswig-flensburg",
  },
  {
    providerUuid: "e1c346e5-22b4-4b80-b98e-5247fea961e3",
    name: "Kreis Segeberg",
    urlPart: "kreis-segeberg",
  },
  {
    providerUuid: "1d9ed3c9-67fd-4f75-af3f-9f9cc0987317",
    name: "Kreis Siegen-Wittgenstein",
    urlPart: "kreis-siegen-wittgenstein",
  },
  {
    providerUuid: "1df83783-3b47-44b5-97eb-9b438743725c",
    name: "Kreis Soest",
    urlPart: "kreis-soest",
  },
  {
    providerUuid: "c6ac0f20-f9b4-4690-b5bb-f87cc897b761",
    name: "Kreis Steinburg",
    urlPart: "kreis-steinburg",
  },
  {
    providerUuid: "4d59f987-4c41-4d17-a586-574ca7414e72",
    name: "Kreis Steinfurt",
    urlPart: "kreis-steinfurt",
  },
  {
    providerUuid: "2d50fc01-f99c-41e1-98df-49684d5b108c",
    name: "Kreis Stormarn",
    urlPart: "kreis-stormarn",
  },
  {
    providerUuid: "c0b612f9-e116-42d5-a551-240df7626d42",
    name: "Kreis Unna",
    urlPart: "kreis-unna",
  },
  {
    providerUuid: "bc184a19-c486-4d33-b7cc-e26d1b00c808",
    name: "Kreis Viersen",
    urlPart: "kreis-viersen",
  },
  {
    providerUuid: "b439bfbc-944a-415c-8d1b-3afd21009978",
    name: "Kreis Warendorf",
    urlPart: "kreis-warendorf",
  },
  {
    providerUuid: "024e6992-78ce-431d-b0ce-5f3ebbcee58a",
    name: "Kreis Wesel",
    urlPart: "kreis-wesel",
  },
  {
    providerUuid: "96ce397f-856a-4f03-aa10-1781de61bbd8",
    name: "Kyffhäuserkreis",
    urlPart: "kyffhaeuserkreis",
  },
  {
    providerUuid: "febb5fcd-2d51-4da3-b8f4-d8600f58726c",
    name: "Lahn-Dill-Kreis",
    urlPart: "lahn-dill-kreis",
  },
  {
    providerUuid: "bd3ae13c-2667-44d0-a437-35063d3c9564",
    name: "Landau in der Pfalz",
    urlPart: "landau-in-der-pfalz",
  },
  {
    providerUuid: "859d9b2e-0231-4842-b5b5-8d89f81620ba",
    name: "Landkreis Ahrweiler",
    urlPart: "landkreis-ahrweiler",
  },
  {
    providerUuid: "c88b1807-3224-42fd-abb5-1b50b862162d",
    name: "Landkreis Aichach-Friedberg",
    urlPart: "landkreis-aichach-friedberg",
  },
  {
    providerUuid: "9f254323-9aa3-47d6-beb9-5df49a69c93d",
    name: "Landkreis Altenburger Land",
    urlPart: "landkreis-altenburger-land",
  },
  {
    providerUuid: "58cb5a71-db3d-4755-a17a-90a81d8e23a7",
    name: "Landkreis Altenkirchen (Westerwald)",
    urlPart: "landkreis-altenkirchen-westerwald",
  },
  {
    providerUuid: "b49700c7-417c-4319-ae4d-f56480a5fc84",
    name: "Landkreis Altmarkkreis Salzwedel",
    urlPart: "landkreis-altmarkkreis-salzwedel",
  },
  {
    providerUuid: "e3f05e7b-c7e5-480e-81a2-ebc6a6148926",
    name: "Landkreis Altötting",
    urlPart: "landkreis-altoetting",
  },
  {
    providerUuid: "fcc2cbea-0131-4c44-98d1-dee4c6e254c0",
    name: "Landkreis Alzey-Worms",
    urlPart: "landkreis-alzey-worms",
  },
  {
    providerUuid: "477505a6-6d6b-4b65-8658-056f1d69094b",
    name: "Landkreis Amberg-Sulzbach",
    urlPart: "landkreis-amberg-sulzbach",
  },
  {
    providerUuid: "9f25b0a6-6168-4822-8c5d-da760cd2c8bb",
    name: "Landkreis Ammerland",
    urlPart: "landkreis-ammerland",
  },
  {
    providerUuid: "a5fc7d26-02f1-4407-b21d-007923926d8b",
    name: "Landkreis Anhalt-Bitterfeld",
    urlPart: "landkreis-anhalt-bitterfeld",
  },
  {
    providerUuid: "70638c72-64aa-4b6b-8065-bcb5ea8fbaf6",
    name: "Landkreis Ansbach",
    urlPart: "landkreis-ansbach",
  },
  {
    providerUuid: "018f4d59-de7c-43eb-aff8-4c14814b3353",
    name: "Landkreis Aschaffenburg",
    urlPart: "landkreis-aschaffenburg",
  },
  {
    providerUuid: "ee9172ac-622a-4ec0-bd90-b7247ac62e75",
    name: "Landkreis Augsburg",
    urlPart: "landkreis-augsburg",
  },
  {
    providerUuid: "ba7927bb-3890-4bfb-a730-e834208d772c",
    name: "Landkreis Aurich",
    urlPart: "landkreis-aurich",
  },
  {
    providerUuid: "19b1bd6a-4330-47a8-b7f7-a1729a7922e4",
    name: "Landkreis Bad Dürkheim",
    urlPart: "landkreis-bad-duerkheim",
  },
  {
    providerUuid: "a1f10c0d-c70f-40a0-8f2a-24bdb8fdf063",
    name: "Landkreis Bad Kissingen",
    urlPart: "landkreis-bad-kissingen",
  },
  {
    providerUuid: "cb1158d8-32f0-477e-bf86-e0340d327b12",
    name: "Landkreis Bad Kreuznach",
    urlPart: "landkreis-bad-kreuznach",
  },
  {
    providerUuid: "9dd4b972-3153-4554-b5d8-331209b9133a",
    name: "Landkreis Bad Tölz-Wolfratshausen",
    urlPart: "landkreis-bad-toelz-wolfratshausen",
  },
  {
    providerUuid: "ae4bd41c-1e84-428b-87e2-c54e89bd26fa",
    name: "Landkreis Bamberg",
    urlPart: "landkreis-bamberg",
  },
  {
    providerUuid: "64987087-1ee7-41d2-9573-e06f4e95cfbc",
    name: "Landkreis Barnim",
    urlPart: "landkreis-barnim",
  },
  {
    providerUuid: "2bcf6aa6-52ad-46da-8a83-a69a37a038b6",
    name: "Landkreis Bautzen",
    urlPart: "landkreis-bautzen",
  },
  {
    providerUuid: "87e45b57-086f-4a95-b310-2b704e423604",
    name: "Landkreis Bayreuth",
    urlPart: "landkreis-bayreuth",
  },
  {
    providerUuid: "20299d77-1642-4e86-981d-edfdc5843b5c",
    name: "Landkreis Berchtesgadener Land",
    urlPart: "landkreis-berchtesgadener-land",
  },
  {
    providerUuid: "c29b0018-d656-4e35-8962-00bd18d2f3f1",
    name: "Landkreis Bergstraße",
    urlPart: "landkreis-bergstrasse",
  },
  {
    providerUuid: "8e3e6dd0-d902-4c39-89d0-ab1f060dc6b9",
    name: "Landkreis Bernkastel-Wittlich",
    urlPart: "landkreis-bernkastel-wittlich",
  },
  {
    providerUuid: "ebac9160-8357-448a-8923-45acc32c3450",
    name: "Landkreis Biberach",
    urlPart: "landkreis-biberach",
  },
  {
    providerUuid: "8220c5a5-9916-4c16-ac18-c5b4b987967e",
    name: "Landkreis Birkenfeld",
    urlPart: "landkreis-birkenfeld",
  },
  {
    providerUuid: "18a43bdf-ded5-418a-a81f-5795549f9514",
    name: "Landkreis Böblingen",
    urlPart: "landkreis-boeblingen",
  },
  {
    providerUuid: "f3e39df4-c407-4d52-a972-556ed112c4e8",
    name: "Landkreis Börde",
    urlPart: "landkreis-boerde",
  },
  {
    providerUuid: "2aba48c3-290d-40a9-b776-09654e563ac0",
    name: "Landkreis Breisgau-Hochschwarzwald",
    urlPart: "landkreis-breisgau-hochschwarzwald",
  },
  {
    providerUuid: "fb0af754-d1a1-4209-839c-8fef41e8e0d3",
    name: "Landkreis Calw",
    urlPart: "landkreis-calw",
  },
  {
    providerUuid: "9152a675-a495-4aa4-b74f-eb4258b0dcec",
    name: "Landkreis Celle",
    urlPart: "landkreis-celle",
  },
  {
    providerUuid: "b0b7070a-5f45-4509-b1b2-712a3deb002e",
    name: "Landkreis Cham",
    urlPart: "landkreis-cham",
  },
  {
    providerUuid: "0ed1dc66-59cc-4ff9-904f-0a8c4e9e665f",
    name: "Landkreis Cloppenburg",
    urlPart: "landkreis-cloppenburg",
  },
  {
    providerUuid: "74082245-704b-4aa9-b1e1-1e5bab63c5bb",
    name: "Landkreis Coburg",
    urlPart: "landkreis-coburg",
  },
  {
    providerUuid: "1c8574d4-eeaf-4ade-8e2e-dd3fbd68394d",
    name: "Landkreis Cochem-Zell",
    urlPart: "landkreis-cochem-zell",
  },
  {
    providerUuid: "5bb3e64a-85a0-4e1a-9836-f8b42ccc26e4",
    name: "Landkreis Cuxhaven",
    urlPart: "landkreis-cuxhaven",
  },
  {
    providerUuid: "25944305-89b5-41a2-9584-e2f305bb9715",
    name: "Landkreis Dachau",
    urlPart: "landkreis-dachau",
  },
  {
    providerUuid: "8ed49f59-4b85-4bd3-a080-7e4a80743668",
    name: "Landkreis Dahme-Spreewald",
    urlPart: "landkreis-dahme-spreewald",
  },
  {
    providerUuid: "3ed709bb-7a94-423a-8f3b-8eca399304c2",
    name: "Landkreis Darmstadt-Dieburg",
    urlPart: "landkreis-darmstadt-dieburg",
  },
  {
    providerUuid: "a3b47e64-eaf9-4b71-ab2b-ca5d38a63ff0",
    name: "Landkreis Deggendorf",
    urlPart: "landkreis-deggendorf",
  },
  {
    providerUuid: "3b64174d-67b7-45d2-8493-c976263294e0",
    name: "Landkreis Diepholz",
    urlPart: "landkreis-diepholz",
  },
  {
    providerUuid: "abdad158-73c9-40c4-99f0-9a3a8752b210",
    name: "Landkreis Dillingen a.d.Donau",
    urlPart: "landkreis-dillingen-addonau",
  },
  {
    providerUuid: "e158923b-c708-44bb-8619-fb8504aa8359",
    name: "Landkreis Dingolfing-Landau",
    urlPart: "landkreis-dingolfing-landau",
  },
  {
    providerUuid: "13916fc7-d7f9-4db4-bdff-62dfb2501a2e",
    name: "Landkreis Donau-Ries",
    urlPart: "landkreis-donau-ries",
  },
  {
    providerUuid: "58884dad-c0d9-454b-b8e8-6e28cd0ae04b",
    name: "Landkreis Ebersberg",
    urlPart: "landkreis-ebersberg",
  },
  {
    providerUuid: "92d54f33-187a-4919-9551-4b0245a29927",
    name: "Landkreis Eichsfeld",
    urlPart: "landkreis-eichsfeld",
  },
  {
    providerUuid: "1d6df1a5-877e-484f-9abc-19b3bb6577b8",
    name: "Landkreis Eichstätt",
    urlPart: "landkreis-eichstaett",
  },
  {
    providerUuid: "88e1bdeb-c9e6-4f98-b083-7dbb8befc885",
    name: "Landkreis Eifelkreis Bitburg-Prüm",
    urlPart: "landkreis-eifelkreis-bitburg-pruem",
  },
  {
    providerUuid: "203561a6-c81c-4736-9a05-0d1b2d20761a",
    name: "Landkreis Elbe-Elster",
    urlPart: "landkreis-elbe-elster",
  },
  {
    providerUuid: "3985f9c1-3968-434a-b184-40cf1c34af6c",
    name: "Landkreis Emmendingen",
    urlPart: "landkreis-emmendingen",
  },
  {
    providerUuid: "06fcabbb-ee14-4e26-996b-f8cb955bff76",
    name: "Landkreis Emsland",
    urlPart: "landkreis-emsland",
  },
  {
    providerUuid: "139cde46-0075-4646-a9a7-d63c9bdd961e",
    name: "Landkreis Erding",
    urlPart: "landkreis-erding",
  },
  {
    providerUuid: "bceaea61-2558-40e9-a70f-6d3eebd3287b",
    name: "Landkreis Erlangen-Höchstadt",
    urlPart: "landkreis-erlangen-hoechstadt",
  },
  {
    providerUuid: "09926d67-fadc-4afa-9d10-1af428d689f0",
    name: "Landkreis Esslingen",
    urlPart: "landkreis-esslingen",
  },
  {
    providerUuid: "e184a7c9-1011-4096-a47a-1ae0093ffc28",
    name: "Landkreis Forchheim",
    urlPart: "landkreis-forchheim",
  },
  {
    providerUuid: "ae9d7a58-0d4b-43e6-a6b6-1b3ec598ccd1",
    name: "Landkreis Freising",
    urlPart: "landkreis-freising",
  },
  {
    providerUuid: "c69d2c18-23b3-446c-aeb2-91c65c8b7936",
    name: "Landkreis Freudenstadt",
    urlPart: "landkreis-freudenstadt",
  },
  {
    providerUuid: "de110c3a-fa56-4acc-a85a-18824aa316e9",
    name: "Landkreis Freyung-Grafenau",
    urlPart: "landkreis-freyung-grafenau",
  },
  {
    providerUuid: "04598b41-304f-47aa-b387-b9c2086bcea6",
    name: "Landkreis Friesland",
    urlPart: "landkreis-friesland",
  },
  {
    providerUuid: "8b876826-8871-4599-8fcb-b5cb6262a354",
    name: "Landkreis Fulda",
    urlPart: "landkreis-fulda",
  },
  {
    providerUuid: "a578af2b-1c36-4276-9cd3-27742d56f069",
    name: "Landkreis Fürstenfeldbruck",
    urlPart: "landkreis-fuerstenfeldbruck",
  },
  {
    providerUuid: "f5907438-e5ad-4e9c-84eb-1bf553dcb706",
    name: "Landkreis Fürth",
    urlPart: "landkreis-fuerth",
  },
  {
    providerUuid: "461285fd-7dc7-4932-b06e-6ed765e04a7b",
    name: "Landkreis Garmisch-Partenkirchen",
    urlPart: "landkreis-garmisch-partenkirchen",
  },
  {
    providerUuid: "39493549-2206-4511-bb80-b10f7f5ebf94",
    name: "Landkreis Germersheim",
    urlPart: "landkreis-germersheim",
  },
  {
    providerUuid: "e7595554-78e7-4582-8834-779718b1ad4a",
    name: "Landkreis Gießen",
    urlPart: "landkreis-giessen",
  },
  {
    providerUuid: "3dda63a4-3e2e-4ef4-a75c-20941616aa73",
    name: "Landkreis Gifhorn",
    urlPart: "landkreis-gifhorn",
  },
  {
    providerUuid: "35571b87-20d9-4370-9647-b99c30dcf2f8",
    name: "Landkreis Göppingen",
    urlPart: "landkreis-goeppingen",
  },
  {
    providerUuid: "20f03308-1065-447d-9ed8-d9eaa96ed24b",
    name: "Landkreis Görlitz",
    urlPart: "landkreis-goerlitz",
  },
  {
    providerUuid: "d8c65d61-4a07-4b35-882e-af67b71c8a29",
    name: "Landkreis Goslar",
    urlPart: "landkreis-goslar",
  },
  {
    providerUuid: "fc8afced-d171-47b6-9935-6a26c1e05df8",
    name: "Landkreis Gotha",
    urlPart: "landkreis-gotha",
  },
  {
    providerUuid: "e6b4a2a8-abeb-4130-8cc7-b47e98206b44",
    name: "Landkreis Göttingen",
    urlPart: "landkreis-goettingen",
  },
  {
    providerUuid: "53b5b3c0-87d0-4bcc-bbc8-08323821692a",
    name: "Landkreis Grafschaft Bentheim",
    urlPart: "landkreis-grafschaft-bentheim",
  },
  {
    providerUuid: "998c660b-04cd-4239-939f-dd20ad381e9b",
    name: "Landkreis Greiz",
    urlPart: "landkreis-greiz",
  },
  {
    providerUuid: "02269321-a472-49c9-b277-07c83b904e0c",
    name: "Landkreis Groß-Gerau",
    urlPart: "landkreis-gross-gerau",
  },
  {
    providerUuid: "35196bc5-abdd-461c-9638-1e3411531f4c",
    name: "Landkreis Günzburg",
    urlPart: "landkreis-guenzburg",
  },
  {
    providerUuid: "3dce783f-d540-4d59-bd6f-2e9059e71e2d",
    name: "Landkreis Hameln-Pyrmont",
    urlPart: "landkreis-hameln-pyrmont",
  },
  {
    providerUuid: "76721cd2-4644-45d1-8c8f-48b1b3712024",
    name: "Landkreis Harburg",
    urlPart: "landkreis-harburg",
  },
  {
    providerUuid: "99992416-a331-464e-8168-2d95052f88e3",
    name: "Landkreis Harz",
    urlPart: "landkreis-harz",
  },
  {
    providerUuid: "ad866c0f-23cc-4b51-a986-2dcefae13c20",
    name: "Landkreis Haßberge",
    urlPart: "landkreis-hassberge",
  },
  {
    providerUuid: "aab0c964-0799-40af-b959-cbb333174177",
    name: "Landkreis Havelland",
    urlPart: "landkreis-havelland",
  },
  {
    providerUuid: "70d28fa4-9ba9-4dd9-ac7e-d3461cfa7f8c",
    name: "Landkreis Heidenheim",
    urlPart: "landkreis-heidenheim",
  },
  {
    providerUuid: "d4ecb9d8-43ca-459f-819d-855a741fed2c",
    name: "Landkreis Heilbronn",
    urlPart: "landkreis-heilbronn",
  },
  {
    providerUuid: "1b5f26d5-67aa-4f87-a1f7-7c02f925ce0b",
    name: "Landkreis Helmstedt",
    urlPart: "landkreis-helmstedt",
  },
  {
    providerUuid: "9b366a83-0acf-4e48-9a13-398f7d4d01d2",
    name: "Landkreis Hersfeld-Rotenburg",
    urlPart: "landkreis-hersfeld-rotenburg",
  },
  {
    providerUuid: "ab2222e3-a684-4a27-aef8-a66bc3afbafb",
    name: "Landkreis Hildburghausen",
    urlPart: "landkreis-hildburghausen",
  },
  {
    providerUuid: "98e980a0-a5c7-4667-a573-8166f3034fa8",
    name: "Landkreis Hildesheim",
    urlPart: "landkreis-hildesheim",
  },
  {
    providerUuid: "3ea3180a-1093-41e2-a4e3-2a35cd63f16e",
    name: "Landkreis Hof",
    urlPart: "landkreis-hof",
  },
  {
    providerUuid: "6c1b32a2-0b32-4eba-a4f1-10618bf9e72b",
    name: "Landkreis Holzminden",
    urlPart: "landkreis-holzminden",
  },
  {
    providerUuid: "f68c933e-324b-459b-8d5d-c028a82c9172",
    name: "Landkreis Jerichower Land",
    urlPart: "landkreis-jerichower-land",
  },
  {
    providerUuid: "98810381-ccba-4927-bfa1-d4c3bfbbdb44",
    name: "Landkreis Kaiserslautern",
    urlPart: "landkreis-kaiserslautern",
  },
  {
    providerUuid: "1877f279-2697-40c1-a61f-5d5c565f78d4",
    name: "Landkreis Karlsruhe",
    urlPart: "landkreis-karlsruhe",
  },
  {
    providerUuid: "4b266d44-d6e5-4f54-b895-2fae6245ea23",
    name: "Landkreis Kassel",
    urlPart: "landkreis-kassel",
  },
  {
    providerUuid: "bb1f443b-32e8-4c5e-9107-c421fe7fbe8b",
    name: "Landkreis Kelheim",
    urlPart: "landkreis-kelheim",
  },
  {
    providerUuid: "b3e03df2-dec7-4c02-8bc3-4c0b25d4af26",
    name: "Landkreis Kitzingen",
    urlPart: "landkreis-kitzingen",
  },
  {
    providerUuid: "d37a2c39-7b1e-48a9-8085-85dbaa2f873d",
    name: "Landkreis Konstanz",
    urlPart: "landkreis-konstanz",
  },
  {
    providerUuid: "5848188b-df1a-4073-9975-640e16264db7",
    name: "Landkreis Kronach",
    urlPart: "landkreis-kronach",
  },
  {
    providerUuid: "98a3b88e-900f-40f9-9d05-1a79ab1cb319",
    name: "Landkreis Kulmbach",
    urlPart: "landkreis-kulmbach",
  },
  {
    providerUuid: "2acb6e94-3c0c-4319-90e3-ac75e6966209",
    name: "Landkreis Kusel",
    urlPart: "landkreis-kusel",
  },
  {
    providerUuid: "f357d15a-5abd-44e1-b854-8be93a56b20c",
    name: "Landkreis Landkreis Rostock",
    urlPart: "landkreis-landkreis-rostock",
  },
  {
    providerUuid: "679d45e2-a2e5-4007-b1d0-c3a32255d003",
    name: "Landkreis Landsberg am Lech",
    urlPart: "landkreis-landsberg-am-lech",
  },
  {
    providerUuid: "62a6eb65-75fe-4e14-9733-0eaa01b71c33",
    name: "Landkreis Landshut",
    urlPart: "landkreis-landshut",
  },
  {
    providerUuid: "4d3a2d96-0e67-4389-a10c-b667aff2757b",
    name: "Landkreis Leer",
    urlPart: "landkreis-leer",
  },
  {
    providerUuid: "042c631f-bf6d-4b8a-93e3-51934dafe6cc",
    name: "Landkreis Leipzig",
    urlPart: "landkreis-leipzig",
  },
  {
    providerUuid: "a4c19b95-fd2c-446a-b4e1-87df2af4122d",
    name: "Landkreis Lichtenfels",
    urlPart: "landkreis-lichtenfels",
  },
  {
    providerUuid: "d6ee8cd3-3477-4a09-bfbc-406deaf877cf",
    name: "Landkreis Limburg-Weilburg",
    urlPart: "landkreis-limburg-weilburg",
  },
  {
    providerUuid: "6bd2fd85-1746-4b33-be64-47e1b9992209",
    name: "Landkreis Lindau (Bodensee)",
    urlPart: "landkreis-lindau-bodensee",
  },
  {
    providerUuid: "15ff91fc-753e-4a4a-b738-6ba07b452c32",
    name: "Landkreis Lörrach",
    urlPart: "landkreis-loerrach",
  },
  {
    providerUuid: "a13832c0-3bf3-40ef-bdfa-3eccb553d96e",
    name: "Landkreis Lüchow-Dannenberg",
    urlPart: "landkreis-luechow-dannenberg",
  },
  {
    providerUuid: "a6bdbd87-21c6-4097-9fd7-66750e7a9524",
    name: "Landkreis Ludwigsburg",
    urlPart: "landkreis-ludwigsburg",
  },
  {
    providerUuid: "ba073be8-f1df-4252-82b4-9a7a86cc6b2d",
    name: "Landkreis Ludwigslust-Parchim",
    urlPart: "landkreis-ludwigslust-parchim",
  },
  {
    providerUuid: "6eb1f419-8fa6-4247-97ed-dd4a077103a1",
    name: "Landkreis Lüneburg",
    urlPart: "landkreis-lueneburg",
  },
  {
    providerUuid: "9f4ccd50-c292-4a3f-bc28-ab5bda496359",
    name: "Landkreis Main-Spessart",
    urlPart: "landkreis-main-spessart",
  },
  {
    providerUuid: "b38cd878-5757-4494-bbb5-bac4eddc7efa",
    name: "Landkreis Mainz-Bingen",
    urlPart: "landkreis-mainz-bingen",
  },
  {
    providerUuid: "8eb226e2-d29c-4a80-bd5d-430688713193",
    name: "Landkreis Mansfeld-Südharz",
    urlPart: "landkreis-mansfeld-suedharz",
  },
  {
    providerUuid: "d0c20e2f-704c-442f-84e6-155655d12c88",
    name: "Landkreis Marburg-Biedenkopf",
    urlPart: "landkreis-marburg-biedenkopf",
  },
  {
    providerUuid: "e521265c-5044-4198-b95d-b34fa1780720",
    name: "Landkreis Märkisch-Oderland",
    urlPart: "landkreis-maerkisch-oderland",
  },
  {
    providerUuid: "97995045-7fe9-4e78-a18e-de7d88144505",
    name: "Landkreis Mayen-Koblenz",
    urlPart: "landkreis-mayen-koblenz",
  },
  {
    providerUuid: "1d71e55a-59da-420c-acf7-5bb46876670d",
    name: "Landkreis Mecklenburgische Seenplatte",
    urlPart: "landkreis-mecklenburgische-seenplatte",
  },
  {
    providerUuid: "f9728556-272d-4b01-b3a8-43002f3e2a28",
    name: "Landkreis Meißen",
    urlPart: "landkreis-meissen",
  },
  {
    providerUuid: "b563bc75-f859-4b92-9a79-d8fe0eb4a827",
    name: "Landkreis Merzig-Wadern",
    urlPart: "landkreis-merzig-wadern",
  },
  {
    providerUuid: "672ad5c9-61e0-410a-995b-f40b70ac7546",
    name: "Landkreis Miesbach",
    urlPart: "landkreis-miesbach",
  },
  {
    providerUuid: "c80fd82e-494d-40ba-b1a1-c9770c1b4a61",
    name: "Landkreis Miltenberg",
    urlPart: "landkreis-miltenberg",
  },
  {
    providerUuid: "0fd12008-68c8-4626-bfb6-026633e2c4f1",
    name: "Landkreis Mittelsachsen",
    urlPart: "landkreis-mittelsachsen",
  },
  {
    providerUuid: "aaeecd84-4725-4d39-aff6-b0643123d35b",
    name: "Landkreis Mühldorf a.Inn",
    urlPart: "landkreis-muehldorf-ainn",
  },
  {
    providerUuid: "747b5af3-8606-45ce-a7b2-21ef388c3821",
    name: "Landkreis München",
    urlPart: "landkreis-muenchen",
  },
  {
    providerUuid: "f355b250-f19c-44ff-ad08-47898c224037",
    name: "Landkreis Neuburg-Schrobenhausen",
    urlPart: "landkreis-neuburg-schrobenhausen",
  },
  {
    providerUuid: "93f7a358-4456-4cb8-9e29-08877f3fec0d",
    name: "Landkreis Neumarkt i.d.OPf.",
    urlPart: "landkreis-neumarkt-idopf",
  },
  {
    providerUuid: "6946f97a-6a36-4ac9-8091-8ba6fd6535aa",
    name: "Landkreis Neunkirchen",
    urlPart: "landkreis-neunkirchen",
  },
  {
    providerUuid: "743a3049-93ab-480f-af20-85e85079fabc",
    name: "Landkreis Neustadt a.d.Aisch-Bad Windsheim",
    urlPart: "landkreis-neustadt-adaisch-bad-windsheim",
  },
  {
    providerUuid: "c6387fe3-caf8-4a54-9e9e-67938eec92c2",
    name: "Landkreis Neustadt a.d.Waldnaab",
    urlPart: "landkreis-neustadt-adwaldnaab",
  },
  {
    providerUuid: "19c85093-33c5-4d19-a87f-30a8b06820f9",
    name: "Landkreis Neu-Ulm",
    urlPart: "landkreis-neu-ulm",
  },
  {
    providerUuid: "21e7ba2f-96bd-4d5f-881b-23a08ea5906b",
    name: "Landkreis Neuwied",
    urlPart: "landkreis-neuwied",
  },
  {
    providerUuid: "2d7e5c96-65bf-4f98-8d1f-f8b6e0c99004",
    name: "Landkreis Nienburg (Weser)",
    urlPart: "landkreis-nienburg-weser",
  },
  {
    providerUuid: "2a6dbdea-c7da-4c26-ba31-cdf6cf2bf3f2",
    name: "Landkreis Nordhausen",
    urlPart: "landkreis-nordhausen",
  },
  {
    providerUuid: "929b0d7f-8855-491f-a478-d7f27ccf4cf5",
    name: "Landkreis Nordsachsen",
    urlPart: "landkreis-nordsachsen",
  },
  {
    providerUuid: "549d359d-e484-44d1-8640-94167faf54ec",
    name: "Landkreis Nordwestmecklenburg",
    urlPart: "landkreis-nordwestmecklenburg",
  },
  {
    providerUuid: "7dccbfea-bbd3-445e-91b1-5585930679d5",
    name: "Landkreis Northeim",
    urlPart: "landkreis-northeim",
  },
  {
    providerUuid: "114aaa21-7e1d-43d7-9f8d-b04a8ba56fde",
    name: "Landkreis Nürnberger Land",
    urlPart: "landkreis-nuernberger-land",
  },
  {
    providerUuid: "08337d48-1236-43aa-ae37-734caadd4734",
    name: "Landkreis Oberallgäu",
    urlPart: "landkreis-oberallgaeu",
  },
  {
    providerUuid: "6c7127c2-1e87-4814-bc69-727cd0a287b6",
    name: "Landkreis Oberhavel",
    urlPart: "landkreis-oberhavel",
  },
  {
    providerUuid: "81e2599a-07e2-4f51-8eeb-13d6983094d0",
    name: "Landkreis Oberspreewald-Lausitz",
    urlPart: "landkreis-oberspreewald-lausitz",
  },
  {
    providerUuid: "87958ccf-37c3-45d1-861a-b0887116f40b",
    name: "Landkreis Oder-Spree",
    urlPart: "landkreis-oder-spree",
  },
  {
    providerUuid: "9e436e57-d12a-472e-8ce0-028a9ceb879c",
    name: "Landkreis Offenbach",
    urlPart: "landkreis-offenbach",
  },
  {
    providerUuid: "345bb8c5-715b-499d-86de-cda098f3d57a",
    name: "Landkreis Oldenburg",
    urlPart: "landkreis-oldenburg",
  },
  {
    providerUuid: "83bde136-62e4-43eb-af37-5d46e606e014",
    name: "Landkreis Osnabrück",
    urlPart: "landkreis-osnabrueck",
  },
  {
    providerUuid: "b3b3ff46-e76c-4b0f-9377-77ff9177ba53",
    name: "Landkreis Ostallgäu",
    urlPart: "landkreis-ostallgaeu",
  },
  {
    providerUuid: "be17384c-690b-42b7-8d1b-b35ca55ded5b",
    name: "Landkreis Osterholz",
    urlPart: "landkreis-osterholz",
  },
  {
    providerUuid: "634fc898-e1c2-469f-827d-42b5033087bd",
    name: "Landkreis Ostprignitz-Ruppin",
    urlPart: "landkreis-ostprignitz-ruppin",
  },
  {
    providerUuid: "8d1679a4-e840-458a-b246-4ebe35abc30e",
    name: "Landkreis Passau",
    urlPart: "landkreis-passau",
  },
  {
    providerUuid: "b1e0058e-e315-4979-9c20-6c3c9d5da05d",
    name: "Landkreis Peine",
    urlPart: "landkreis-peine",
  },
  {
    providerUuid: "377eb8e6-ea3e-4d8c-9a5b-616b23899fe5",
    name: "Landkreis Pfaffenhofen a.d.Ilm",
    urlPart: "landkreis-pfaffenhofen-adilm",
  },
  {
    providerUuid: "a36f72f9-7a71-4ede-96fa-9888e07d3b45",
    name: "Landkreis Potsdam-Mittelmark",
    urlPart: "landkreis-potsdam-mittelmark",
  },
  {
    providerUuid: "821b066f-08ce-4cd0-b06d-1dcae968741e",
    name: "Landkreis Prignitz",
    urlPart: "landkreis-prignitz",
  },
  {
    providerUuid: "9a53c6aa-60ae-46c0-8cec-bd20f61c0e42",
    name: "Landkreis Rastatt",
    urlPart: "landkreis-rastatt",
  },
  {
    providerUuid: "ad7f2237-d313-42e7-9f9a-f5a205157bae",
    name: "Landkreis Ravensburg",
    urlPart: "landkreis-ravensburg",
  },
  {
    providerUuid: "d31b8260-d0c9-4357-91a4-a383d291391b",
    name: "Landkreis Regen",
    urlPart: "landkreis-regen",
  },
  {
    providerUuid: "587418bc-2d5a-49c7-88da-6f1c7ce1072b",
    name: "Landkreis Regensburg",
    urlPart: "landkreis-regensburg",
  },
  {
    providerUuid: "c1944b66-0055-4aac-a193-3dcec99b63a7",
    name: "Landkreis Reutlingen",
    urlPart: "landkreis-reutlingen",
  },
  {
    providerUuid: "eb088faa-f999-49d7-a82d-0d4a4673298e",
    name: "Landkreis Rhön-Grabfeld",
    urlPart: "landkreis-rhoen-grabfeld",
  },
  {
    providerUuid: "5c089fa4-e647-4e0c-b01f-0b70519836a4",
    name: "Landkreis Rosenheim",
    urlPart: "landkreis-rosenheim",
  },
  {
    providerUuid: "95f8d95c-1671-4f13-ad64-450f959ed837",
    name: "Landkreis Rotenburg (Wümme)",
    urlPart: "landkreis-rotenburg-wuemme",
  },
  {
    providerUuid: "7d02f553-4408-436d-a229-fc32191c3a00",
    name: "Landkreis Roth",
    urlPart: "landkreis-roth",
  },
  {
    providerUuid: "dac9c364-f855-460a-b916-a89089726214",
    name: "Landkreis Rottal-Inn",
    urlPart: "landkreis-rottal-inn",
  },
  {
    providerUuid: "c6cd7095-90cb-4fc9-a445-a02a697aba4b",
    name: "Landkreis Rottweil",
    urlPart: "landkreis-rottweil",
  },
  {
    providerUuid: "5f9e78bd-4550-4665-91c2-5b2c72a66d8a",
    name: "Landkreis Saalfeld-Rudolstadt",
    urlPart: "landkreis-saalfeld-rudolstadt",
  },
  {
    providerUuid: "f9635195-be92-45aa-a0de-b72e3d2af27a",
    name: "Landkreis Saarlouis",
    urlPart: "landkreis-saarlouis",
  },
  {
    providerUuid: "d8fa9dec-7b9c-48d9-8ba4-886e41cf1539",
    name: "Landkreis Sächsische Schweiz-Osterzgebirge",
    urlPart: "landkreis-saechsische-schweiz-osterzgebirge",
  },
  {
    providerUuid: "353daf8d-6478-4b96-87c4-c65dd50db2c4",
    name: "Landkreis Schaumburg",
    urlPart: "landkreis-schaumburg",
  },
  {
    providerUuid: "8956a7ea-4c68-416c-8fea-46b39d660b6f",
    name: "Landkreis Schmalkalden-Meiningen",
    urlPart: "landkreis-schmalkalden-meiningen",
  },
  {
    providerUuid: "4a839a1c-7f40-4294-ae61-b9eb531efe27",
    name: "Landkreis Schwäbisch Hall",
    urlPart: "landkreis-schwaebisch-hall",
  },
  {
    providerUuid: "4d409ebc-bb13-480a-bb91-9f8aaa89ceaf",
    name: "Landkreis Schwandorf",
    urlPart: "landkreis-schwandorf",
  },
  {
    providerUuid: "27b42fc5-2c41-494d-93e0-95fb15b517b8",
    name: "Landkreis Schweinfurt",
    urlPart: "landkreis-schweinfurt",
  },
  {
    providerUuid: "f5b07b76-a430-4590-a371-2530fa02e49a",
    name: "Landkreis Sigmaringen",
    urlPart: "landkreis-sigmaringen",
  },
  {
    providerUuid: "dcc0085f-d84a-4a3c-8df7-a91a716f2ccd",
    name: "Landkreis Sömmerda",
    urlPart: "landkreis-soemmerda",
  },
  {
    providerUuid: "9f4e27a6-c42b-4050-8839-94768b27ddb0",
    name: "Landkreis Sonneberg",
    urlPart: "landkreis-sonneberg",
  },
  {
    providerUuid: "74128c2f-3675-423a-8128-3984dfa8b7e6",
    name: "Landkreis Spree-Neiße",
    urlPart: "landkreis-spree-neisse",
  },
  {
    providerUuid: "1c56a170-526e-4b17-8d4d-80a7368e5b8e",
    name: "Landkreis Stade",
    urlPart: "landkreis-stade",
  },
  {
    providerUuid: "3d635d56-a831-4aa1-9c4b-fac93e18ac4a",
    name: "Landkreis Starnberg",
    urlPart: "landkreis-starnberg",
  },
  {
    providerUuid: "064e0dd7-22a2-4391-b05d-f00ead2a8fc7",
    name: "Landkreis Stendal",
    urlPart: "landkreis-stendal",
  },
  {
    providerUuid: "9ca444bc-163e-4453-8a77-95c075d92031",
    name: "Landkreis Straubing-Bogen",
    urlPart: "landkreis-straubing-bogen",
  },
  {
    providerUuid: "924481f3-0fb7-449d-aef8-3bc3632cb4e9",
    name: "Landkreis St. Wendel",
    urlPart: "landkreis-st-wendel",
  },
  {
    providerUuid: "0e53d277-e62e-495f-bfe1-feb4845d6452",
    name: "Landkreis Südliche Weinstraße",
    urlPart: "landkreis-suedliche-weinstrasse",
  },
  {
    providerUuid: "58c1ba94-c421-49ab-9fd4-393174b35f9b",
    name: "Landkreis Südwestpfalz",
    urlPart: "landkreis-suedwestpfalz",
  },
  {
    providerUuid: "c8fee641-73d8-493b-9016-031dd7092b24",
    name: "Landkreis Teltow-Fläming",
    urlPart: "landkreis-teltow-flaeming",
  },
  {
    providerUuid: "65353abb-745c-4b3a-9803-607eab4e90f9",
    name: "Landkreis Tirschenreuth",
    urlPart: "landkreis-tirschenreuth",
  },
  {
    providerUuid: "0e1cba91-b943-4cc5-a41c-b5dedc5494de",
    name: "Landkreis Traunstein",
    urlPart: "landkreis-traunstein",
  },
  {
    providerUuid: "2b1d266d-0b9e-4473-89e8-924ff1654a38",
    name: "Landkreis Trier-Saarburg",
    urlPart: "landkreis-trier-saarburg",
  },
  {
    providerUuid: "9f15318a-74ed-4a1b-a98a-48a4cd218585",
    name: "Landkreis Tübingen",
    urlPart: "landkreis-tuebingen",
  },
  {
    providerUuid: "eea0fefe-ae84-4b5f-b00c-d20e9fe6fca0",
    name: "Landkreis Tuttlingen",
    urlPart: "landkreis-tuttlingen",
  },
  {
    providerUuid: "91f001bc-1ca1-417d-b61b-c6d130301bd1",
    name: "Landkreis Uckermark",
    urlPart: "landkreis-uckermark",
  },
  {
    providerUuid: "c1561992-cd51-47c2-a457-a1b40fdf432d",
    name: "Landkreis Uelzen",
    urlPart: "landkreis-uelzen",
  },
  {
    providerUuid: "a039be8d-80b8-4912-9a97-a9ebd1e6c130",
    name: "Landkreis Unterallgäu",
    urlPart: "landkreis-unterallgaeu",
  },
  {
    providerUuid: "637d72a8-a3c4-4ed6-a0d6-8687678f7da8",
    name: "Landkreis Vechta",
    urlPart: "landkreis-vechta",
  },
  {
    providerUuid: "86cbf42f-3e3b-4bad-8043-97ff50e1cf11",
    name: "Landkreis Verden",
    urlPart: "landkreis-verden",
  },
  {
    providerUuid: "ab8648c3-d033-4f06-b809-ec47f87f219d",
    name: "Landkreis Vorpommern-Greifswald",
    urlPart: "landkreis-vorpommern-greifswald",
  },
  {
    providerUuid: "2c812314-037a-4946-9126-c836ea4ab48f",
    name: "Landkreis Vorpommern-Rügen",
    urlPart: "landkreis-vorpommern-ruegen",
  },
  {
    providerUuid: "765dfecf-a64e-479a-9795-6c7b8a513bbc",
    name: "Landkreis Vulkaneifel",
    urlPart: "landkreis-vulkaneifel",
  },
  {
    providerUuid: "13a93102-d6bf-403e-8b25-57ff08719f05",
    name: "Landkreis Waldeck-Frankenberg",
    urlPart: "landkreis-waldeck-frankenberg",
  },
  {
    providerUuid: "193ee09f-aeb8-4fac-bd78-cf6b555327fb",
    name: "Landkreis Waldshut",
    urlPart: "landkreis-waldshut",
  },
  {
    providerUuid: "2511dcaa-aa11-44c1-9205-0dc4d546e481",
    name: "Landkreis Weilheim-Schongau",
    urlPart: "landkreis-weilheim-schongau",
  },
  {
    providerUuid: "43535b5f-939b-4383-82e4-e5a99e245165",
    name: "Landkreis Weimarer Land",
    urlPart: "landkreis-weimarer-land",
  },
  {
    providerUuid: "47f40a0d-3dbe-4cc8-a829-94b4e7fcdaec",
    name: "Landkreis Weißenburg-Gunzenhausen",
    urlPart: "landkreis-weissenburg-gunzenhausen",
  },
  {
    providerUuid: "22b5ce31-b5b1-493c-8944-7149a3ffcc83",
    name: "Landkreis Wesermarsch",
    urlPart: "landkreis-wesermarsch",
  },
  {
    providerUuid: "652260c6-32ae-474f-8683-529f84166774",
    name: "Landkreis Wittenberg",
    urlPart: "landkreis-wittenberg",
  },
  {
    providerUuid: "0eee97d1-2888-4e45-9386-e323efe9a60f",
    name: "Landkreis Wittmund",
    urlPart: "landkreis-wittmund",
  },
  {
    providerUuid: "0a46ec19-a04f-4e8b-89a9-39b9da5a7ed2",
    name: "Landkreis Wolfenbüttel",
    urlPart: "landkreis-wolfenbuettel",
  },
  {
    providerUuid: "ac3cfda3-fb70-42aa-b5a1-c826ac0f4f61",
    name: "Landkreis Wunsiedel i.Fichtelgebirge",
    urlPart: "landkreis-wunsiedel-ifichtelgebirge",
  },
  {
    providerUuid: "abfc722c-ed0f-4f88-9887-cfe2b5e097c6",
    name: "Landkreis Würzburg",
    urlPart: "landkreis-wuerzburg",
  },
  {
    providerUuid: "1452eaaf-9917-4041-a723-23373b40959e",
    name: "Landkreis Zwickau",
    urlPart: "landkreis-zwickau",
  },
  {
    providerUuid: "06094d29-e748-4009-985c-5a566dce3905",
    name: "Landshut",
    urlPart: "landshut",
  },
  {
    providerUuid: "75c89166-a043-4ddd-ad69-ab6b711de175",
    name: "Leipzig",
    urlPart: "leipzig",
  },
  {
    providerUuid: "9f6a000b-fd5d-4654-b3f1-ea7db6d77943",
    name: "Leverkusen",
    urlPart: "leverkusen",
  },
  {
    providerUuid: "275ed238-d8c9-4d78-86e0-52df3085c66e",
    name: "Lübeck",
    urlPart: "luebeck",
  },
  {
    providerUuid: "d91e2975-a39e-4a34-b2c5-17796b723edc",
    name: "Ludwigshafen am Rhein",
    urlPart: "ludwigshafen-am-rhein",
  },
  {
    providerUuid: "2da4d135-5cee-4616-90c1-930d03856464",
    name: "Magdeburg",
    urlPart: "magdeburg",
  },
  {
    providerUuid: "138ad206-07e7-45ed-b192-a7cc0edc8f16",
    name: "Main-Kinzig-Kreis",
    urlPart: "main-kinzig-kreis",
  },
  {
    providerUuid: "81efd99c-7b23-40ff-bba9-e24eab0d79bc",
    name: "Main-Tauber-Kreis",
    urlPart: "main-tauber-kreis",
  },
  {
    providerUuid: "c445679f-465c-492a-b334-ac96f402150a",
    name: "Main-Taunus-Kreis",
    urlPart: "main-taunus-kreis",
  },
  {
    providerUuid: "4f517117-2294-4579-8cb8-1b23f25c524f",
    name: "Mainz",
    urlPart: "mainz",
  },
  {
    providerUuid: "dc9f3a43-7fe1-4014-ae86-91e4531ea13c",
    name: "Mannheim",
    urlPart: "mannheim",
  },
  {
    providerUuid: "98532924-7059-4aa1-976e-566e2f8f79de",
    name: "Märkischer Kreis",
    urlPart: "maerkischer-kreis",
  },
  {
    providerUuid: "a8fd3554-77eb-452d-86f5-f464e3bc9865",
    name: "Memmingen",
    urlPart: "memmingen",
  },
  {
    providerUuid: "38805e5d-d6d4-41ed-a882-140959663a24",
    name: "Mönchengladbach",
    urlPart: "moenchengladbach",
  },
  {
    providerUuid: "daabf03e-016c-42c5-a65a-31a6a208ade6",
    name: "Mülheim an der Ruhr",
    urlPart: "muelheim-an-der-ruhr",
  },
  {
    providerUuid: "6ce5ddd7-97ee-42ee-a004-5fa073cef5f2",
    name: "München",
    urlPart: "muenchen",
  },
  {
    providerUuid: "1fa5b759-1d72-4e7b-a6d7-10a08c12027a",
    name: "Münster",
    urlPart: "muenster",
  },
  {
    providerUuid: "9ae493d7-6228-4774-af21-675c18573772",
    name: "Neckar-Odenwald-Kreis",
    urlPart: "neckar-odenwald-kreis",
  },
  {
    providerUuid: "453f56b6-6e94-4a8d-b8e6-0e0b94e34fac",
    name: "Neumünster",
    urlPart: "neumuenster",
  },
  {
    providerUuid: "d163dd08-3f14-4081-86e3-4a31d83fdd53",
    name: "Neustadt an der Weinstraße",
    urlPart: "neustadt-an-der-weinstrasse",
  },
  {
    providerUuid: "8d616893-9086-46b9-9adb-34423496a85f",
    name: "Nürnberg",
    urlPart: "nuernberg",
  },
  {
    providerUuid: "58723610-2c23-4b99-994d-a620d1d44b38",
    name: "Oberbergischer Kreis",
    urlPart: "oberbergischer-kreis",
  },
  {
    providerUuid: "785aacc4-f9e1-4a0f-963e-467d68e757b5",
    name: "Oberhausen",
    urlPart: "oberhausen",
  },
  {
    providerUuid: "4163c477-e712-407f-96fa-a9778b4cf93a",
    name: "Odenwaldkreis",
    urlPart: "odenwaldkreis",
  },
  {
    providerUuid: "0623ca95-59da-4ef9-a58b-474b60cebae2",
    name: "Offenbach am Main",
    urlPart: "offenbach-am-main",
  },
  {
    providerUuid: "1549c5a4-3b2b-4c80-a1e9-8a517ab26ea1",
    name: "Oldenburg (Oldenburg)",
    urlPart: "oldenburg-oldenburg",
  },
  {
    providerUuid: "5f453040-aadd-4906-8b16-3f0cc9af303c",
    name: "Ortenaukreis",
    urlPart: "ortenaukreis",
  },
  {
    providerUuid: "86db75ed-fbdc-4a0d-9e42-07c80149f0ed",
    name: "Osnabrück",
    urlPart: "osnabrueck",
  },
  {
    providerUuid: "77c8e293-a354-4395-8f34-51d96860678d",
    name: "Ostalbkreis",
    urlPart: "ostalbkreis",
  },
  {
    providerUuid: "000430a8-098c-4bc0-87bb-c9ebe1d6fafd",
    name: "Passau",
    urlPart: "passau",
  },
  {
    providerUuid: "fedf460a-d95f-48c7-80a3-ad3e3c31dc3f",
    name: "Pforzheim",
    urlPart: "pforzheim",
  },
  {
    providerUuid: "69a6c22f-560a-4469-a98e-8723625d5674",
    name: "Pirmasens",
    urlPart: "pirmasens",
  },
  {
    providerUuid: "d0c4cedb-6b62-4afe-9604-3e1ef06f1e11",
    name: "Potsdam",
    urlPart: "potsdam",
  },
  {
    providerUuid: "978ee4df-fac6-4388-87ae-c97da9d55403",
    name: "Regensburg",
    urlPart: "regensburg",
  },
  {
    providerUuid: "9fe1b99d-c728-4154-81f9-5b6dd89ea695",
    name: "Regionalverband Saarbrücken",
    urlPart: "regionalverband-saarbruecken",
  },
  {
    providerUuid: "7648e349-5df7-4c04-ad56-3ba75be5ae84",
    name: "Region Hannover",
    urlPart: "region-hannover",
  },
  {
    providerUuid: "ced623cd-5e83-44c8-a9a3-d0d7397f8497",
    name: "Remscheid",
    urlPart: "remscheid",
  },
  {
    providerUuid: "180be217-038f-4edf-85f0-1eebe50b6a7f",
    name: "Rems-Murr-Kreis",
    urlPart: "rems-murr-kreis",
  },
  {
    providerUuid: "1e6fd57f-d652-4b26-a354-babe63936f26",
    name: "Rhein-Erft-Kreis",
    urlPart: "rhein-erft-kreis",
  },
  {
    providerUuid: "301acd1c-00bd-48b0-9256-d6dd05708967",
    name: "Rheingau-Taunus-Kreis",
    urlPart: "rheingau-taunus-kreis",
  },
  {
    providerUuid: "86e006ed-dba6-47aa-92c6-b1ad5d5562e3",
    name: "Rhein-Hunsrück-Kreis",
    urlPart: "rhein-hunsrueck-kreis",
  },
  {
    providerUuid: "fcbd3d9f-10e9-4a7b-ab8a-fee8835b2700",
    name: "Rheinisch-Bergischer Kreis",
    urlPart: "rheinisch-bergischer-kreis",
  },
  {
    providerUuid: "537a8f2e-d9a4-4e0a-9d3b-c7cb3b780453",
    name: "Rhein-Lahn-Kreis",
    urlPart: "rhein-lahn-kreis",
  },
  {
    providerUuid: "fd858d6f-2926-4f06-83d6-a41c07a9b292",
    name: "Rhein-Neckar-Kreis",
    urlPart: "rhein-neckar-kreis",
  },
  {
    providerUuid: "8749ee4e-a759-4933-9a2b-773d656df0c5",
    name: "Rhein-Pfalz-Kreis",
    urlPart: "rhein-pfalz-kreis",
  },
  {
    providerUuid: "54875639-e8f2-4845-8ce5-f88d53dab709",
    name: "Rhein-Sieg-Kreis",
    urlPart: "rhein-sieg-kreis",
  },
  {
    providerUuid: "42775a3c-1933-46e4-8020-05b03db2501d",
    name: "Rosenheim",
    urlPart: "rosenheim",
  },
  {
    providerUuid: "7e995a3c-9d8d-4761-a384-9b2f17783445",
    name: "Rostock",
    urlPart: "rostock",
  },
  {
    providerUuid: "621f706d-0119-45c5-acdd-dff79cedd6cc",
    name: "Saale-Holzland-Kreis",
    urlPart: "saale-holzland-kreis",
  },
  {
    providerUuid: "bb1c3d40-7cb0-4a8c-9cb0-592ef7b4a44c",
    name: "Saalekreis",
    urlPart: "saalekreis",
  },
  {
    providerUuid: "c588a806-166e-4d5f-b8f0-826408075b1f",
    name: "Saale-Orla-Kreis",
    urlPart: "saale-orla-kreis",
  },
  {
    providerUuid: "0ca6c801-f7d8-45fd-b03c-ade1d1ac5091",
    name: "Saarpfalz-Kreis",
    urlPart: "saarpfalz-kreis",
  },
  {
    providerUuid: "e2bbf6c1-b085-4c78-a30b-0ac1a14b6b88",
    name: "Salzgitter",
    urlPart: "salzgitter",
  },
  {
    providerUuid: "df5df49b-4476-46ec-b2c3-e3c2d2a72e14",
    name: "Salzlandkreis",
    urlPart: "salzlandkreis",
  },
  {
    providerUuid: "504dec8b-5e0b-4f23-8ff5-79d6c4963657",
    name: "Schwabach",
    urlPart: "schwabach",
  },
  {
    providerUuid: "0612ac20-bf32-4115-b37c-e05f5b22220b",
    name: "Schwalm-Eder-Kreis",
    urlPart: "schwalm-eder-kreis",
  },
  {
    providerUuid: "9175c852-4383-4420-86b6-e5ae81d5c0fd",
    name: "Schwarzwald-Baar-Kreis",
    urlPart: "schwarzwald-baar-kreis",
  },
  {
    providerUuid: "e0debf4b-ab3e-40bd-9f9b-c02d8764e949",
    name: "Schweinfurt",
    urlPart: "schweinfurt",
  },
  {
    providerUuid: "db8081c4-9696-4058-9239-b2b9de0a71c1",
    name: "Schwerin",
    urlPart: "schwerin-mecklenburg-vorpommern",
  },
  {
    providerUuid: "130888ad-5402-4e52-8cb1-8d68d7944e96",
    name: "Solingen",
    urlPart: "solingen",
  },
  {
    providerUuid: "5fa7924e-b039-40be-b8af-359f013a30e7",
    name: "Speyer",
    urlPart: "speyer",
  },
  {
    providerUuid: "086ea04f-581f-4e4e-8829-e7efdb00b15f",
    name: "Städteregion Aachen",
    urlPart: "staedteregion-aachen",
  },
  {
    providerUuid: "975ce5d9-1197-4807-95ea-b1467a8203a7",
    name: "Straubing",
    urlPart: "straubing",
  },
  {
    providerUuid: "5a385121-575f-4054-afb3-03a58ec66b04",
    name: "Stuttgart",
    urlPart: "stuttgart",
  },
  {
    providerUuid: "073e4d08-65e2-46db-a1b4-8b092dee4c3b",
    name: "Suhl",
    urlPart: "suhl",
  },
  {
    providerUuid: "f7b992b5-a1cf-4a07-b1d5-5b6d66a14af1",
    name: "Trier",
    urlPart: "trier",
  },
  {
    providerUuid: "fdc9d028-540e-4400-965f-360560656f3f",
    name: "Ulm",
    urlPart: "ulm",
  },
  {
    providerUuid: "753a1235-7f46-4b44-89b7-32182884b670",
    name: "Unstrut-Hainich-Kreis",
    urlPart: "unstrut-hainich-kreis",
  },
  {
    providerUuid: "dd3ae68c-e447-432e-8045-50c8d4d3f904",
    name: "Vogelsbergkreis",
    urlPart: "vogelsbergkreis",
  },
  {
    providerUuid: "b7fecee8-dd09-4b1f-b9eb-430137111594",
    name: "Vogtlandkreis",
    urlPart: "vogtlandkreis",
  },
  {
    providerUuid: "7dd5e4dd-d39c-4fa7-a9e2-f4efb7d9a6be",
    name: "Wartburgkreis",
    urlPart: "wartburgkreis",
  },
  {
    providerUuid: "e6853441-c482-48fc-ae5c-67e3457b8b4d",
    name: "Weiden i.d.OPf.",
    urlPart: "weiden-idopf",
  },
  {
    providerUuid: "97082373-1e89-45e8-91ab-607d5da367dd",
    name: "Weimar",
    urlPart: "weimar",
  },
  {
    providerUuid: "b660f3fb-c0fd-425e-8c89-9cf9b13d2b22",
    name: "Werra-Meißner-Kreis",
    urlPart: "werra-meissner-kreis",
  },
  {
    providerUuid: "1bb6ddc6-7c94-4a5a-99ec-a51521c2ead2",
    name: "Westerwaldkreis",
    urlPart: "westerwaldkreis",
  },
  {
    providerUuid: "67c4bb9d-20d8-408b-9cb3-6b957138d568",
    name: "Wetteraukreis",
    urlPart: "wetteraukreis",
  },
  {
    providerUuid: "65ba5a3e-9e92-47df-9197-80b73d3e81d3",
    name: "Wiesbaden",
    urlPart: "wiesbaden",
  },
  {
    providerUuid: "6e2492f8-2262-400c-9e8d-c986c21de1af",
    name: "Wilhelmshaven",
    urlPart: "wilhelmshaven",
  },
  {
    providerUuid: "d8e93504-2b65-4403-998d-7973872a9c9a",
    name: "Wolfsburg",
    urlPart: "wolfsburg",
  },
  {
    providerUuid: "a7bdd299-752a-4a1f-92f7-d58d3e888162",
    name: "Worms",
    urlPart: "worms",
  },
  {
    providerUuid: "e6dd2edc-2986-444f-8f27-f8c23666c3d2",
    name: "Wuppertal",
    urlPart: "wuppertal",
  },
  {
    providerUuid: "fe1b1b2f-5fc6-4fe9-9e07-4f0a65f56980",
    name: "Würzburg",
    urlPart: "wuerzburg",
  },
  {
    providerUuid: "b6a61090-38e8-40c8-9f8a-2913bc25c6e9",
    name: "Zollernalbkreis",
    urlPart: "zollernalbkreis",
  },
  {
    providerUuid: "813b2858-45e9-4c1b-a955-898bc3f39813",
    name: "Zweibrücken",
    urlPart: "zweibruecken",
  },
];

export default adminRegions;
