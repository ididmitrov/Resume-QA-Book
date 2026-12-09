topics.push(
  {
    id: "api-csharp",
    number: 7,
    title: "API Testing with C#",
    subtitle: "RestSharp, JSON и NUnit",
    lectures: [
      {
        id: "cs-integration",
        number: 1,
        title: "Integration тестът",
        subtitle: "Модулите вече говорят помежду си",
        tags: ["основи"],
        teaser: "Unit тестът гледа една функция. Integration тестът гледа дали модулите си подават данни и дали разговорът между тях издържа.",
        content: [
          {
            type: "p",
            text: "Integration testing проверява сглобеното поведение: интерфейсите между модулите, потокът на данните и самата комуникация. Идва след unit тестовете и преди system теста.",
          },
          {
            type: "h2",
            text: "Какво хваща",
          },
          {
            type: "list",
            items: [
              "Дефект на границата между два модула, който всеки поотделно е зелен.",
              "Счупен обмен с база, с API (REST, SOAP, GraphQL) или с друга услуга.",
              "Целта е системата да остане цяла: частите работят и заедно.",
            ],
          },
          {
            type: "callout",
            title: "За QA",
            text: "API тестът в това занятие е integration тест. Клиентът праща заявка, сървърът връща отговор, а проверката е върху този договор, не върху частен метод.",
          },
        ],
      },
      {
        id: "cs-api",
        number: 2,
        title: "API и уеб услуга",
        subtitle: "Договорът, по който две програми си говорят",
        tags: ["API"],
        teaser: "API е наборът от функции и правила, по които софтуер говори със софтуер. Уеб услугата изнася такъв API през мрежата.",
        content: [
          {
            type: "p",
            text: "API (Application Programming Interface) е посредник. Две приложения не четат вътрешния си код. Следват общ набор от функции и спецификации. JDBC свързва Java с база, Windows API свързва програма с операционната система, Web Audio API пуска звук в браузъра.",
          },
          {
            type: "h2",
            text: "Уеб услуга",
          },
          {
            type: "list",
            items: [
              "Back-end API, достъпно по мрежата, качено на уеб сървър.",
              "Протоколът и форматът се избират: HTTP, REST, GraphQL, gRPC, SOAP, JSON, XML, YAML.",
              "REST е най-разпространеният стандарт за уеб услуга. Занятието тества него.",
            ],
          },
          {
            type: "callout",
            title: "Какво се проверява при REST",
            text: "Endpoint-ът е URL към ресурс. Методът казва действието. Статусът казва изхода. Тялото на заявката и на отговора се сравняват с договора.",
          },
        ],
      },
      {
        id: "cs-kinds",
        number: 3,
        title: "SOAP, GraphQL и REST",
        subtitle: "Три договора, три различни проверки",
        tags: ["протоколи"],
        teaser: "SOAP носи XML плик и строг WSDL. GraphQL пита за точно полетата. REST ползва HTTP методите и обикновено JSON.",
        content: [
          {
            type: "h2",
            text: "SOAP",
          },
          {
            type: "p",
            text: "SOAP е протоколен API. Съобщението е XML плик с header и body, а услугите се описват с WSDL. Избира се там, където сигурността и транзакционната надеждност тежат. Тестът валидира плика, хедърите, тялото и WS-* правилата.",
          },
          {
            type: "example",
            label: "Прогноза за времето",
            prompt: "WSDL: ndfdXML.wsdl на National Weather Service\nОперация: прогноза\nSOAP Action: LatLonListCityNames\nЗаявка и отговор: XML плик с града или координатите и върнатите данни",
          },
          {
            type: "h2",
            text: "GraphQL",
          },
          {
            type: "list",
            items: [
              "Клиентът описва точно кои полета иска. Сървърът връща това дърво, без излишни и без липсващи парчета.",
              "Един endpoint. При GitHub той е https://api.github.com/graphql.",
              "Тестът проверява формата на заявката, върнатите полета и че тежката заявка не дърпа целия обект.",
            ],
          },
          {
            type: "example",
            label: "Последните три issue-та",
            prompt: "query {\n  repository(owner: \"octocat\", name: \"Hello-World\") {\n    issues(last: 3) {\n      edges { node { title url } }\n    }\n  }\n}",
          },
          {
            type: "h2",
            text: "REST",
          },
          {
            type: "list",
            items: [
              "Стилът е Representational State Transfer: прост, stateless, с еднакъв интерфейс.",
              "Действията са HTTP методите GET, POST, PUT, DELETE.",
              "Тялото обикновено е JSON, понякога XML.",
              "GitHub REST v3 живее на https://api.github.com. Публичните хранилища на потребител са GET /users/{username}/repos.",
            ],
          },
        ],
      },
      {
        id: "cs-serialize",
        number: 4,
        title: "Сериализация",
        subtitle: "Обектът става текст и после пак обект",
        tags: ["JSON"],
        teaser: "По жицата не пътува C# обект. Пътува плосък текст. Сериализацията го сплесква, десериализацията го сглобява обратно.",
        content: [
          {
            type: "p",
            text: "При REST клиентът и сървърът си обменят данни във формат, който и двете страни четат. Serialization превръща обект или структура в плосък запис за HTTP, файл или склад. Deserialization сглобява получения запис обратно в обект.",
          },
          {
            type: "h2",
            text: "Двете посоки в теста",
          },
          {
            type: "list",
            items: [
              "Заявката: обектът с полетата се сериализира в JSON тяло.",
              "Отговорът: JSON низът се десериализира в клас, и проверките гледат свойства, не парчета текст.",
              "Ако името на свойството и ключът в JSON се разминават, обектът ще е празен при зелен статус.",
            ],
          },
          {
            type: "callout",
            title: "За QA",
            text: "Статус 200 с грешно напаснати имена минава погледа и пада в асърта. Ключът в договора и свойството в DTO-то са една проверка.",
          },
        ],
      },
      {
        id: "cs-system-json",
        number: 5,
        title: "System.Text.Json",
        subtitle: "Вграденият сериализатор на .NET",
        tags: ["JSON"],
        teaser: "JsonSerializer.Serialize прави низа. JsonSerializer.Deserialize<T> го връща в класа. Пакетът е System.Text.Json.",
        content: [
          {
            type: "p",
            text: ".NET сериализира и парсва JSON през System.Text.Json. В проекта влизат System.Text.Json и System.Text.Json.Serialization.",
          },
          {
            type: "example",
            label: "Обект към низ",
            prompt: "class WeatherForecast\n{\n    public DateTime Date { get; set; } = DateTime.Now;\n    public int TemperatureC { get; set; } = 30;\n    public string Summary { get; set; } = \"Hot summer day\";\n}\n\nvar forecast = new WeatherForecast();\nstring weatherInfo = JsonSerializer.Serialize(forecast);\nConsole.WriteLine(weatherInfo);",
          },
          {
            type: "example",
            label: "Файл към обект",
            prompt: "string jsonString = File.ReadAllText(file);\nWeatherForecast forecast =\n    JsonSerializer.Deserialize<WeatherForecast>(jsonString);",
          },
          {
            type: "callout",
            title: "Кога стига",
            text: "За четене и писане на JSON вграденият сериализатор стига. JSON.NET се взима, когато трябват атрибути, друго именуване или LINQ върху дървото.",
          },
        ],
      },
      {
        id: "cs-jsonnet",
        number: 6,
        title: "JSON.NET",
        subtitle: "JsonConvert, атрибути и LINQ",
        tags: ["JSON.NET"],
        teaser: "Newtonsoft.Json добавя JsonConvert, контрол върху имената и заявки към JObject. По подразбиране изходът е един ред.",
        content: [
          {
            type: "p",
            text: "JSON.NET е рамката на Newtonsoft за .NET. Има повече от вграденото: LINQ-to-JSON и преминаване между JSON и XML. Слага се през NuGet. Статичният вход е JsonConvert.",
          },
          {
            type: "example",
            label: "Двете посоки",
            prompt: "var jsonProduct = JsonConvert.SerializeObject(product);\nvar objProduct = JsonConvert.DeserializeObject<Product>(jsonProduct);\n\nJsonConvert.SerializeObject(products, Formatting.Indented);",
          },
          {
            type: "h2",
            text: "Контрол върху полетата",
          },
          {
            type: "list",
            items: [
              "По подразбиране всяко свойство влиза в JSON.",
              "[JsonProperty(\"user\")] кръщава Username на ключа user.",
              "[JsonIgnore] пропуска свойството. Паролата стои тук.",
              "SnakeCaseNamingStrategy през ContractResolver и JsonSerializerSettings сменя всички имена наведнъж.",
              "DeserializeAnonymousType пълни анонимен шаблон от низ, когато отделен клас е излишен.",
            ],
          },
          {
            type: "h2",
            text: "LINQ-to-JSON",
          },
          {
            type: "list",
            items: [
              "JObject.Parse чете низ или файл в дърво.",
              "Индексът person[\"FirstName\"] вади стойност без клас.",
              "Select върху масив събира име и вложени продукти в един низ.",
            ],
          },
        ],
      },
      {
        id: "cs-restsharp",
        number: 7,
        title: "RestSharp",
        subtitle: "Клиентът, който праща заявката",
        tags: ["RestSharp"],
        teaser: "RestSharp е .NET клиент за REST. Сглобява метода, пътя, параметрите, тялото и автентикацията, после връща отговора.",
        content: [
          {
            type: "p",
            text: "RestSharp е клиентска библиотека за REST в .NET. Сайтът е restsharp.dev. Праща синхронни и асинхронни заявки, слага query, форма и сегменти в URL, сериализира JSON и XML и познава Basic, JWT и OAuth.",
          },
          {
            type: "h2",
            text: "Най-малката заявка",
          },
          {
            type: "list",
            items: [
              "Пакетът се слага от NuGet.",
              "RestClient държи базовия адрес.",
              "RestRequest държи пътя и метода.",
              "Execute праща и връща отговор. Content е тялото като текст.",
            ],
          },
          {
            type: "example",
            label: "Публичните хранилища на SoftUni",
            prompt: "using RestSharp;\n\nvar client = new RestClient(\"https://api.github.com\");\nvar request = new RestRequest(\"/users/softuni/repos\", Method.Get);\nvar response = client.Execute(request);\nConsole.WriteLine(response.Content);",
          },
          {
            type: "callout",
            title: "Таймаут",
            text: "Общият таван стои на клиента и важи за всяка негова заявка. Отделен таван стои на конкретния RestRequest, когато само тя трябва да се откаже по-рано.",
          },
        ],
      },
      {
        id: "cs-github-read",
        number: 8,
        title: "Четене от GitHub",
        subtitle: "Сегменти в пътя и клас за отговора",
        tags: ["GitHub"],
        teaser: "Къдравите скоби в пътя са празни места. AddUrlSegment ги пълни преди Execute. После JSON става списък от Repo.",
        content: [
          {
            type: "p",
            text: "Пътят /repos/{user}/{repo}/issues/{id} има три празни места. Стойностите се слагат с AddUrlSegment върху заявката, и чак тогава се вика Execute. Сегмент след Execute не влиза в адреса, който вече е тръгнал.",
          },
          {
            type: "example",
            label: "Едно issue",
            prompt: "var client = new RestClient(\"https://api.github.com\");\nvar request = new RestRequest(\n    \"/repos/{user}/{repo}/issues/{id}\", Method.Get);\nrequest.AddUrlSegment(\"user\", \"testnakov\");\nrequest.AddUrlSegment(\"repo\", \"test-nakov-repo\");\nrequest.AddUrlSegment(\"id\", 1);\nvar response = client.Execute(request);\nConsole.WriteLine(response.StatusCode);\nConsole.WriteLine(response.Content);",
          },
          {
            type: "h2",
            text: "Отговор в клас",
          },
          {
            type: "p",
            text: "Класът Repo повтаря полетата от документацията на GitHub: id, full_name, html_url. Content се подава на Deserialize и става List<Repo>. Имената на свойствата следват ключовете, за да се напълнят.",
          },
          {
            type: "example",
            label: "Списък хранилища",
            prompt: "public class Repo\n{\n    public int id { get; set; }\n    public string full_name { get; set; }\n    public string html_url { get; set; }\n}\n\nvar request = new RestRequest(\"/users/softuni/repos\", Method.Get);\nvar resp = client.Execute(request);\nvar repos = JsonSerializer.Deserialize<List<Repo>>(resp.Content);",
          },
        ],
      },
      {
        id: "cs-github-write",
        number: 9,
        title: "Писане в GitHub",
        subtitle: "Токен, Basic auth и POST",
        tags: ["GitHub"],
        teaser: "Четенето на публично хранилище е отворено. Създаването на issue иска токен. Токенът се слага като парола в basic authentication.",
        content: [
          {
            type: "p",
            text: "Публично четене минава без вход. Промяна в хранилище иска API token от https://github.com/settings/tokens/new. В обхвата Select scopes се избира Repo. RestSharp праща потребител и токен през HttpBasicAuthenticator.",
          },
          {
            type: "example",
            label: "Ново issue",
            prompt: "var client = new RestClient(new RestClientOptions(\"https://api.github.com\")\n{\n    Authenticator = new HttpBasicAuthenticator(\"username\", \"api-token\")\n});\nvar request = new RestRequest(\n    \"/repos/testnakov/test-nakov-repo/issues\", Method.Post);\nrequest.AddHeader(\"Content-Type\", \"application/json\");\nrequest.AddJsonBody(new { title = \"Title\", body = \"Body\" });\nvar response = client.Execute(request);\nConsole.WriteLine(response.StatusCode);",
          },
          {
            type: "h2",
            text: "Трите заявки от задачата",
          },
          {
            type: "list",
            items: [
              "GET всички issue-та от testnakov/test-nakov-repo.",
              "POST ново issue в същото хранилище.",
              "PATCH върху създаденото issue.",
              "Резултатът се вижда в issue tracker-а на проекта.",
            ],
          },
          {
            type: "callout",
            title: "Токенът",
            text: "Токенът е тайна. Стои в променлива на средата или в user secrets. В изходния код и в лога мястото му е празно.",
          },
        ],
      },
      {
        id: "cs-nunit",
        number: 10,
        title: "NUnit и данни",
        subtitle: "Тестов проект, [TestCase] и Zippopotam",
        tags: ["NUnit"],
        teaser: "Нов NUnit проект, пакет RestSharp, после методи. [TestCase] пуска същия метод с друг ред данни и го брои за отделен тест.",
        content: [
          {
            type: "p",
            text: "API тестовете в C# се сглобяват така: нов NUnit Test Project във Visual Studio, RestSharp от NuGet, после тестови методи. Клиентът се вдига в подготовката на класа, с автентикацията, която писането изисква.",
          },
          {
            type: "h2",
            text: "Трите метода за GitHub",
          },
          {
            type: "list",
            items: [
              "Get All Issues праща GET и проверява успеха и списъка.",
              "Create New Issue праща POST с title и body и проверява, че issue-то е създадено.",
              "Edit Created Issue праща PATCH към върнатото id и проверява промяната.",
            ],
          },
          {
            type: "h2",
            text: "Data-driven",
          },
          {
            type: "p",
            text: "Data-driven тестът е един метод и много редове данни: в кода или от таблица. Всеки [TestCase(...)] става отделен тест. Данните влизат като аргументи на метода.",
          },
          {
            type: "example",
            label: "Zippopotam",
            prompt: "GET https://api.zippopotam.us/ca/M5S\n\n[TestCase(\"ca\", \"M5S\")]\n[TestCase(\"us\", \"90210\")]\npublic void ZipReturnsPlace(string country, string zip)\n{\n    var request = new RestRequest($\"/{country}/{zip}\", Method.Get);\n    var response = client.Execute(request);\n    Assert.That(response.StatusCode, Is.EqualTo(HttpStatusCode.OK));\n}",
          },
          {
            type: "callout",
            title: "Какво остава от занятието",
            text: "REST заявката минава през RestSharp. Обектът става JSON и JSON става обект. NUnit подрежда проверките. [TestCase] повтаря метода с нов ред, без копиран тест.",
          },
        ],
      },
    ],
  },
  {
    id: "performance",
    number: 8,
    title: "Performance Testing",
    subtitle: "Натоварване, метрики и инструменти",
    lectures: [
      {
        id: "pf-nonfunc",
        number: 1,
        title: "Отвъд вярно и грешно",
        subtitle: "Функционално, съвместимост, използваемост",
        tags: ["основи"],
        teaser: "Функционалният тест отговаря с да или не. Нефункционалният пита колко добре системата издържа условията, в които я пускаме.",
        content: [
          {
            type: "p",
            text: "Функционалният тест проверява правило: резултатът е верен или не е. Нефункционалният оценява как приложението се държи при дадени условия и ограничения.",
          },
          {
            type: "h2",
            text: "Съвместимост",
          },
          {
            type: "list",
            items: [
              "Едно и също поведение в различни среди.",
              "Браузър, версия на операционната система, телефон и таблет, мрежова конфигурация.",
            ],
          },
          {
            type: "h2",
            text: "Използваемост",
          },
          {
            type: "list",
            items: [
              "Колко бързо нов човек научава екрана.",
              "Колко бързо свършва задача и дали я помни след пауза.",
              "Колко грешки прави и колко тежки са.",
              "Дали самото ползване е приятно.",
            ],
          },
          {
            type: "callout",
            title: "Къде стои performance",
            text: "Performance тестът е нефункционален. Функцията може да връща верния отговор и пак да е неизползваема, ако отговорът идва твърде късно или пада при обичайния брой хора.",
          },
        ],
      },
      {
        id: "pf-what",
        number: 2,
        title: "Какво мери performance тестът",
        subtitle: "Скорост, мащаб и устойчивост",
        tags: ["основи"],
        teaser: "Търсят се тесните места преди потребителите да ги намерят. Трите въпроса са колко бързо, до колко хора и дали остава стабилно.",
        content: [
          {
            type: "p",
            text: "Performance testing е нефункционално тестване на приложение под конкретно натоварване. Целта е тесните места да се видят и да се махнат преди релийз.",
          },
          {
            type: "h2",
            text: "Трите фокуса",
          },
          {
            type: "list",
            items: [
              "Speed: колко бързо системата отговаря.",
              "Scalability: до колко едновременни потребители издържа.",
              "Stability: дали остава стабилна, когато товарът се мени.",
            ],
          },
          {
            type: "h2",
            text: "Защо се пуска преди релийз",
          },
          {
            type: "list",
            items: [
              "Забавянето под тежък товар се вижда в лабораторията, не в ревютата.",
              "Спрял или муден продукт струва продажби и време на хората, които го ползват.",
              "Числата от теста дават аргумент за поправка, преди пазарът да я поиска.",
            ],
          },
        ],
      },
      {
        id: "pf-load",
        number: 3,
        title: "Load testing",
        subtitle: "Очакваният реален товар",
        tags: ["видове"],
        teaser: "Load тестът пуска толкова хора, колкото продуктът обещава да понесе. Търси се гладка работа в нормалния ден, не счупването.",
        content: [
          {
            type: "p",
            text: "Load testing оценява приложението под очаквания реален товар: много потребители влизат или работят едновременно. Проблемите се търсят преди пускането, за да е стабилно при нормални обстоятелства.",
          },
          {
            type: "example",
            label: "Хиляда души за час",
            prompt: "Очакван връх: 1000 едновременни потребители\nСкриптът се настройва на 1000 виртуални потребители\nПродължителност: 1 час\nСлед края се чете как приложението се държи на този връх",
          },
          {
            type: "callout",
            title: "Въпросът на теста",
            text: "Издържа ли системата деня, за който е проектирана. Границата на счупване е друг тест.",
          },
        ],
      },
      {
        id: "pf-stress",
        number: 4,
        title: "Stress testing",
        subtitle: "Над капацитета, до точката на счупване",
        tags: ["видове"],
        teaser: "Stress тестът качва товара над очакваното и гледа къде свършват CPU, памет и диск. Soak и spike са негови по-тесни форми.",
        content: [
          {
            type: "p",
            text: "Stress testing слага системата под по-тежък трафик от очаквания. Търси се как работи над границата си. Натискът е върху CPU, памет и дискове. Излизат бавен обмен, недостиг на памет, повредени данни и дупки в сигурността. Пуска се преди или след като системата е жива, и преди голямо събитие, за да се репетира трафикът.",
          },
          {
            type: "example",
            label: "Хиляда стават хиляда и двеста",
            prompt: "Очакван товар: 1000 потребители\nStress: 1200\nПита се: къде е точката на счупване, какъв е процентът грешки,\nпада ли, за колко се възстановява и тече ли памет.",
          },
          {
            type: "callout",
            title: "Двете по-тесни форми",
            text: "Soak държи товара дълго. Spike го вдига и сваля рязко. И двете са под вида stress, с различен въпрос.",
          },
        ],
      },
      {
        id: "pf-soak-spike",
        number: 5,
        title: "Soak и spike",
        subtitle: "Дълъг равен товар и внезапен скок",
        tags: ["видове"],
        teaser: "Soak пита дали след часове метриките са същите като в началото. Spike пита дали системата оживява след кратък взрив от хора и се връща.",
        content: [
          {
            type: "h2",
            text: "Soak, наричан и endurance",
          },
          {
            type: "p",
            text: "Soak държи стабилен или бавно растящ товар дълго време. Търсят се проблеми, които се появяват след продължителна работа. Throughput и времето за отговор в края се сравняват с началото.",
          },
          {
            type: "example",
            label: "Декларация, която се ползва с дни",
            prompt: "Приложението се ползва непрекъснато от различни хора\nПаметта е критичната величина\nПрогон: 24 часа до 2 дни, с наблюдение на паметта през цялото време",
          },
          {
            type: "h2",
            text: "Spike",
          },
          {
            type: "p",
            text: "Spike проверява внезапни качвания и сваляния на товара за кратко, на няколко пъти. Прави се преди събитие с по-висок от нормалния трафик и проверява дали приложението се възстановява след взрива.",
          },
          {
            type: "example",
            label: "Кампания или билети",
            prompt: "Магазин по време на реклама, или каса за билети в минутата на обявата\nХората идват наведнъж и после изчезват\nТестът гони този профил, не плавното качване",
          },
        ],
      },
      {
        id: "pf-scale",
        number: 6,
        title: "Мащаб, капацитет и обем",
        subtitle: "Scalability, capacity, volume",
        tags: ["видове"],
        teaser: "Scalability гледа дали системата се уголемява. Capacity намира тавана при дадено обещание за време. Volume пълни данните, не опашката от хора.",
        content: [
          {
            type: "h2",
            text: "Scalability",
          },
          {
            type: "p",
            text: "Пита се дали приложението се вдига заедно с хората и дали после може да се свие. Планът за още сървъри идва от този тест. Пример: стрийминг с обичайни 50 000 зрители и събитие за 300 000. Тестът показва таван 200 000, ресурсът се вдига за събитието и се сваля след него.",
          },
          {
            type: "h2",
            text: "Capacity",
          },
          {
            type: "p",
            text: "Capacity е по-тясното от scalability. Търси се най-големият брой потребители или транзакции, при който обещаната цел още държи. Ако 20 души дават страница за 3,5 секунди, въпросът е на кое число времето минава тази граница. Това число е безопасната зона.",
          },
          {
            type: "h2",
            text: "Volume, наричан и flood",
          },
          {
            type: "p",
            text: "Volume пълни данни, не едновременни сесии. Прави се файл или таблица с малък и с голям обем и се мери функцията върху тях. Книжарница с 10 000 записа търси добре, при 50 000 леко забавя, при 100 000 се чупи. Оттам идват индекс или по-силен сървър.",
          },
        ],
      },
      {
        id: "pf-metrics",
        number: 7,
        title: "Метриките",
        subtitle: "Време, пропускателна способност, грешки, ресурс",
        tags: ["метрики"],
        teaser: "Без число тестът е впечатление. Response time, percentile, throughput и error rate казват дали целта е удържана.",
        content: [
          {
            type: "p",
            text: "Метриките оценяват системата под товар, подреждат какво да се тества първо, мерят мащаба, слагат базова линия за нормалния ден и показват CPU, памет и мрежа, включително на чужд API.",
          },
          {
            type: "h2",
            text: "Време за отговор",
          },
          {
            type: "list",
            items: [
              "Response time е от заявката на човека до пристигналия отговор.",
              "Minimum е най-късият случай. Maximum е най-дългият.",
              "Average е сборът от времената, делен на броя заявки.",
              "90-ият персентил е времето, под което се връщат най-бързите 90% от заявките.",
            ],
          },
          {
            type: "h2",
            text: "Поток, грешки и машина",
          },
          {
            type: "list",
            items: [
              "Throughput е заявки за единица време: общ брой дели се на общото време.",
              "Error rate е броят неуспешни, делен на всички, по 100.",
              "CPU utilization е 1 минус делът време, в което процесорът е безработен, по 100.",
              "Memory utilization е заетата памет към цялата, по 100.",
              "Latency е обработка плюс път по мрежата. Network latency е само забавянето по мрежата.",
              "Wait time за човека е response time без обработката. За приложението е обработката без чакането на опашка.",
              "Concurrent user capacity е таванът от хора без влошено време и без грешки.",
              "Transaction pass и fail са дяловете успешни и неуспешни транзакции.",
            ],
          },
          {
            type: "callout",
            title: "Средното лъже само",
            text: "Средното време крие опашката от бавни заявки. 90-ият персентил показва какво получава почти всеки, без най-бавните десет процента да останат невидими.",
          },
        ],
      },
      {
        id: "pf-tools",
        number: 8,
        title: "Инструментите",
        subtitle: "JMeter, BlazeMeter, k6 и Loader.io",
        tags: ["инструменти"],
        teaser: "Инструментът пуска товара, гледа системата и събира метриките. Четирите от занятието се делят по място, език и дали са облак.",
        content: [
          {
            type: "p",
            text: "Инструментът за performance покрива плана, пускането, наблюдението, отчета и анализа. Трите общи способности са: да симулира товар, да наблюдава системата и да чете метриките.",
          },
          {
            type: "h2",
            text: "Четирите",
          },
          {
            type: "list",
            items: [
              "JMeter е безплатен Java инструмент от 1998. Load тест върху уеб, услуги, бази, LDAP и скриптове. Планът се записва, има разширения и разпределен master-slave. Сваля се от jmeter.apache.org.",
              "BlazeMeter е облак върху JMeter: много географски точки, отчет в реално време, виртуални услуги, синтетични данни, API мониторинг и Selenium скриптове.",
              "k6 е отворен инструмент на JavaScript, с изпълнение на Go. Тестовете са код, има запис от Chrome и влиза лесно в CI. Сайтът е k6.io.",
              "Loader.io е облак за уеб и API, с безплатен таван, регистрация през страница или API и наблюдение в реално време.",
            ],
          },
          {
            type: "h2",
            text: "Как се разделят",
          },
          {
            type: "list",
            items: [
              "JMeter и k6 се пускат локално. BlazeMeter и Loader.io са облак. k6 има и облачен вариант.",
              "Скриптът на JMeter е XML план. На k6 е JavaScript. Loader.io се описва през страница или API.",
              "Собствен протокол извън HTTP е силата на JMeter чрез разширения. k6 и Loader.io са основно HTTP.",
              "И четирите се връзват към CI. Цената е нула за отворените, с платени облачни планове при останалите.",
            ],
          },
        ],
      },
      {
        id: "pf-steps",
        number: 9,
        title: "Седемте стъпки",
        subtitle: "От средата до повторния прогон",
        tags: ["процес"],
        teaser: "Средата, критериите, сценариите, подготовката, скриптът, прогонът и настройката. На прогона размитите думи стават числа.",
        content: [
          {
            type: "p",
            text: "Методът се мени, целта остава: да се покаже, че системата държи предварително зададени критерии, да се сравнят две системи, или да се намери частта, която влошава резултата.",
          },
          {
            type: "h2",
            text: "Редът",
          },
          {
            type: "list",
            items: [
              "Среда: желязо, софтуер, мрежа и налични инструменти, близо до продукцията.",
              "Критерии: throughput, време за отговор, ресурс. Ако спецификацията мълчи, се сравнява с подобно приложение.",
              "План: как се мени ползването, ключовите сценарии, данните и кои метрики се събират.",
              "Подготовка на средата и инструментите.",
              "Скриптове по плана.",
              "Прогон с наблюдение.",
              "Анализ, настройка и нов прогон. Спира се, когато тясното място е самият CPU и следващото решение е по-силен процесор.",
            ],
          },
          {
            type: "h2",
            text: "Шест примерни случая",
          },
          {
            type: "list",
            items: [
              "Времето за отговор при 1000 едновременни души е до 4 секунди.",
              "Времето при бавна мрежа остава в уговорената граница.",
              "Намира се броят хора, при който приложението пада.",
              "Базата се мери при 500 едновременни четения и записи.",
              "CPU и памет на приложението и на базата се мерят на върха.",
              "Времето се мери при нисък, нормален, умерен и тежък товар.",
            ],
          },
          {
            type: "callout",
            title: "На самия прогон",
            text: "„Приемливо“ и „тежък товар“ се заменят с числа. Числата идват от бизнеса и от техниката на това приложение.",
          },
        ],
      },
    ],
  },
  {
    id: "ci-cd",
    number: 9,
    title: "Continuous Integration",
    subtitle: "Пайплайн, GitHub Actions и Jenkins",
    lectures: [
      {
        id: "ci-what",
        number: 1,
        title: "Какво е CI/CD",
        subtitle: "От commit до работещ продукт, по автоматичен път",
        tags: ["основи"],
        teaser: "CI/CD автоматизират пътя на промяната: кодът се слива често, тестовете тръгват сами, доставката е готова всеки ден.",
        content: [
          {
            type: "p",
            text: "CI/CD събира Continuous Integration, Continuous Delivery и Continuous Deployment. Голяма част от пътя между commit и продукция върви сама. Хората сливат промените в общо хранилище, а то се тества и се докарва до пускане често и предвидимо.",
          },
          {
            type: "h2",
            text: "Трите думи",
          },
          {
            type: "list",
            items: [
              "Continuous integration: кодът се пише, тества и се влива в продукта.",
              "Continuous delivery: новият къс е готов за пускане непрекъснато.",
              "Continuous deployment: пускането самото също е автоматично.",
              "QA наблюдава пайплайна и понякога го поддържа.",
            ],
          },
          {
            type: "callout",
            title: "Занятието",
            text: "Двата инструмента тук са GitHub Actions и Jenkins. Идеята на пайплайна е една. Различават се файлът, в който се описва, и къде живее сървърът.",
          },
        ],
      },
      {
        id: "ci-pieces",
        number: 2,
        title: "CI, тестове, delivery, deployment",
        subtitle: "Четири практики, които се бъркат по име",
        tags: ["основи"],
        teaser: "CI влива кода поне веднъж на ден и го строи. Delivery държи продукта готов за пускане. Deployment го пуска сам.",
        content: [
          {
            type: "h2",
            text: "Continuous integration",
          },
          {
            type: "list",
            items: [
              "Кодът от различни хора се влива често, поне веднъж на ден.",
              "Строежът и тестовете тръгват сами, обикновено при git push към даден клон.",
              "Проблемът на сливането се вижда рано.",
              "Системата, която го прави, е Jenkins, GitHub Actions, TeamCity или Azure Pipelines.",
            ],
          },
          {
            type: "h2",
            text: "Continuous testing",
          },
          {
            type: "list",
            items: [
              "Автоматичните тестове са част от доставката.",
              "Unit тестовете тръгват на всеки commit или push.",
              "Integration тестовете тръгват на по-едрите вливания.",
              "End-to-end тестовете тръгват нощем, защото траят с часове.",
            ],
          },
          {
            type: "h2",
            text: "Delivery и deployment",
          },
          {
            type: "p",
            text: "Continuous delivery държи кода готов за пускане във всеки момент: строи се, тестовете минават, конфигурацията и пакетите за продукция са налице. Пример е готов .apk за Android. Continuous deployment продължава една крачка: след push към даден клон строежът, тестовете и самото качване минават сами, към тестова среда или направо към продукция. Качването е скрипт.",
          },
        ],
      },
      {
        id: "ci-pipeline",
        number: 3,
        title: "Пайплайнът и средите",
        subtitle: "Push, строеж, тестове, качване",
        tags: ["пайплайн"],
        teaser: "На git push пайплайнът строи, пуска тестовете и или качва, или само приготвя пакета. Всяка среда си има своя роля.",
        content: [
          {
            type: "p",
            text: "CI/CD пайплайнът е CI плюс CD. На git push той сам строи софтуера, пуска unit и integration тестовете и качва в тестова среда за end-to-end, или само приготвя пакета, или качва направо в продукция.",
          },
          {
            type: "h2",
            text: "Четирите среди",
          },
          {
            type: "list",
            items: [
              "Development: тук се прави commit.",
              "Testing: тук са интеграцията и автоматичните тестове.",
              "Staging: тук е доставката и приемането от човек.",
              "Production: тук е автоматичното качване и наблюдението.",
            ],
          },
          {
            type: "callout",
            title: "Delivery срещу deployment",
            text: "Delivery спира на готов пакет, който човек може да пусне. Deployment натиска пускането сам след успешните стъпки.",
          },
        ],
      },
      {
        id: "ci-principles",
        number: 4,
        title: "Принципи и ползи",
        subtitle: "Едно хранилище, малки вливания, строеж който се тества сам",
        tags: ["принципи"],
        teaser: "В хранилището стои всичко за строежа. Към главния клон се влива често и на малки парчета. Строежът сам казва дали е здрав.",
        content: [
          {
            type: "h2",
            text: "Принципи",
          },
          {
            type: "list",
            items: [
              "Едно хранилище съдържа всичко нужно за строежа: код, структура на базата, библиотеки, скриптове.",
              "Към главния клон се влива често, на малки парчета.",
              "Строежът е автоматичен и сам пуска тестовете си.",
            ],
          },
          {
            type: "h2",
            text: "Какво се печели",
          },
          {
            type: "list",
            items: [
              "По-бързо качване в уеб и по-рядък дефект, който излиза чак при сливане.",
              "По-кратък път до продукта и по-лесно връщане на промяна.",
              "Лог на всяко пускане и тестове, на които може да се разчита.",
              "Клиентът получава по-често работеща версия.",
            ],
          },
        ],
      },
      {
        id: "ci-actions-model",
        number: 5,
        title: "GitHub Actions",
        subtitle: "Събитие, workflow, job, step, action",
        tags: ["GitHub Actions"],
        teaser: "Actions е CI/CD вътре в GitHub. Събитие пуска workflow. Workflow държи jobs. Job държи steps. Step вика action или команда.",
        content: [
          {
            type: "p",
            text: "GitHub Actions е CI/CD платформа в самото хранилище. Автоматизира workflow за строеж, тестове и качване. За публично хранилище е безплатна, а безплатният план за частно включва 2000 минути на месец. Работи с много езици и се връзва с Azure, Docker и други платформи.",
          },
          {
            type: "h2",
            text: "Веригата",
          },
          {
            type: "list",
            items: [
              "Event пуска един или няколко workflow-а.",
              "Workflow държи jobs, например build, проверка за сигурност, deploy.",
              "Jobs по подразбиране вървят успоредно. Ако един чака друг, вървят един след друг.",
              "Job е редица от steps върху един и същ runner. Steps вървят един след друг.",
              "Step е shell команда или action. Action е готова команда за многократна употреба.",
              "Runner е сървърът, който върти job. Върти един job наведнъж и връща прогрес, логове и резултат. Бива хостнат от GitHub или собствен.",
            ],
          },
          {
            type: "h2",
            text: "Кое събитие пуска workflow",
          },
          {
            type: "list",
            items: [
              "Събитие в хранилището: push, pull request.",
              "Събитие на самия workflow, webhook от външна услуга, външно или вътрешно действие.",
              "Разписание или ръчно пускане.",
              "Файлът е YAML в .github/workflows. Едно хранилище може да има много workflow-и.",
            ],
          },
        ],
      },
      {
        id: "ci-actions-yaml",
        number: 6,
        title: "Ключовите думи в YAML",
        subtitle: "name, on, jobs, runs-on, steps, uses, run",
        tags: ["GitHub Actions"],
        teaser: "on казва кога. jobs изрежда работата. runs-on избира машината. uses вика готова action. run изпълнява команда.",
        content: [
          {
            type: "list",
            items: [
              "name е етикетът, който GitHub показва за workflow или step.",
              "on изрежда събитията, които пускат workflow-а.",
              "jobs изрежда jobs.",
              "runs-on избира средата на runner-а.",
              "steps изрежда стъпките в job-а.",
              "uses вика вече написана action с версия, например v4.",
              "with подава входните параметри на тази action.",
              "run изпълнява shell команда на runner-а.",
            ],
          },
          {
            type: "example",
            label: "Строеж и тестове на .NET",
            prompt: "name: CI\non:\n  push:\n    branches: [main]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - name: Checkout\n        uses: actions/checkout@v4\n      - name: Setup .NET\n        uses: actions/setup-dotnet@v4\n        with:\n          dotnet-version: 8.0.x\n      - name: Test\n        run: dotnet test",
          },
          {
            type: "callout",
            title: "Marketplace",
            text: "GitHub Marketplace събира готови actions. GitHub предлага и шаблон за workflow според кода в хранилището. uses сочи към такава action и към нейната версия.",
          },
        ],
      },
      {
        id: "ci-jenkins",
        number: 7,
        title: "Jenkins",
        subtitle: "Сървър, Jenkinsfile и pipeline as code",
        tags: ["Jenkins"],
        teaser: "Jenkins е отворен сървър за CI/CD с уеб страница и хиляди плъгини. Пайплайнът се пише като код във Jenkinsfile в корена на проекта.",
        content: [
          {
            type: "p",
            text: "Jenkins е отворен automation сървър за CI/CD, с много платформи, езици и плъгини. Има уеб интерфейс, разпределени строежи върху много агенти и разширения, без да се пише всичко на ръка.",
          },
          {
            type: "h2",
            text: "Pipeline as code",
          },
          {
            type: "list",
            items: [
              "Пайплайнът е част от кода на приложението, за да се рецензира и да има история.",
              "Jenkinsfile стои обикновено в корена на хранилището.",
              "Езикът е Groovy. Двата записа са declarative и scripted.",
              "Вътре има stages (build, test, deploy), steps (конкретните команди), nodes и agents (къде върви).",
            ],
          },
          {
            type: "h2",
            text: "Какво пуска job",
          },
          {
            type: "list",
            items: [
              "Промяна в кода: commit или merge.",
              "Ръчно пускане от страницата на Jenkins.",
              "Край на друг job: upstream или downstream.",
              "Насрочено събитие.",
            ],
          },
          {
            type: "callout",
            title: "Job, step, action",
            text: "Job е единицата работа. Може да приеме параметри и пази артефакти и резултат. Step е командата вътре в него. Action е самата операция: пипа работното дърво, състоянието на строежа или праща известие.",
          },
        ],
      },
      {
        id: "ci-jenkinsfile",
        number: 8,
        title: "Declarative и scripted",
        subtitle: "Четим блок или пълен Groovy",
        tags: ["Jenkins"],
        teaser: "Declarative има готова форма: pipeline, agent, stages, stage, steps, post. Scripted е node и свободен Groovy, когато формата утеснява.",
        content: [
          {
            type: "h2",
            text: "Declarative",
          },
          {
            type: "p",
            text: "По-новият запис. Структурата е зададена предварително и се чете отгоре надолу. Подхожда на ясен път build, test, deploy.",
          },
          {
            type: "example",
            label: "Declarative",
            prompt: "pipeline {\n  agent any\n  stages {\n    stage('Build') {\n      steps {\n        // команди за строеж\n      }\n    }\n  }\n  post {\n    always {\n      // след края на пайплайна\n    }\n  }\n}",
          },
          {
            type: "h2",
            text: "Scripted",
          },
          {
            type: "p",
            text: "По-старият запис, чист Groovy. Дава пълен контрол и по-сложна логика. Избира се, когато предварителната форма не стига.",
          },
          {
            type: "example",
            label: "Scripted",
            prompt: "node {\n  stage('Build') {\n    // команди за строеж\n  }\n  stage('Test') {\n    // команди за тестове\n  }\n  stage('Deploy') {\n    // команди за качване\n  }\n}",
          },
          {
            type: "h2",
            text: "Думите в declarative",
          },
          {
            type: "list",
            items: [
              "pipeline огражда целия процес. agent казва къде върви.",
              "stages е редицата. stage е една фаза. steps са командите в нея.",
              "script вкарва произволен Groovy. environment задава променливи.",
              "post казва какво да стане след края: винаги, при успех или при провал.",
            ],
          },
        ],
      },
      {
        id: "ci-architecture",
        number: 9,
        title: "Controller, агенти и плъгини",
        subtitle: "Как Jenkins се разпъва на много машини",
        tags: ["Jenkins"],
        teaser: "Controller раздава job-овете. Агентите ги въртят. Плъгините добавят инструменти, без ядрото да надебелее.",
        content: [
          {
            type: "p",
            text: "Jenkins е разпределен. Controller (по-рано master) нарежда job-овете, праща ги към възли и ги наблюдава. Агентът е машината, която реално строи и тества. Много агенти работят едновременно, в различни среди.",
          },
          {
            type: "h2",
            text: "Мащаб и сигурност",
          },
          {
            type: "list",
            items: [
              "Хоризонтално се расте с още агенти.",
              "Job-овете се разпределят според настройките и възможностите на агента.",
              "Има различни начини за вход. Връзката controller–агент може да е шифрована, за да пътуват кодът и резултатът защитено.",
            ],
          },
          {
            type: "h2",
            text: "Плъгини",
          },
          {
            type: "p",
            text: "Плъгинът е основният начин Jenkins да порасне. Екосистемата има хиляди. Ядрото остава тънко, а нужната способност се добавя. Така сървърът следва инструментите на екипа.",
          },
          {
            type: "callout",
            title: "Какво остава от занятието",
            text: "CI влива често и строи сам. Delivery държи пакета готов. Deployment го качва сам. В GitHub описанието е YAML със събитие, jobs и steps. В Jenkins описанието е Jenkinsfile, declarative или scripted, върху controller и агенти.",
          },
        ],
      },
    ],
  },
  {
    id: "logging",
    number: 10,
    title: "Logging & Reporting",
    subtitle: "Логове, TRX, артефакти и Allure",
    lectures: [
      {
        id: "lg-why",
        number: 1,
        title: "Провалът сам по себе си",
        subtitle: "„Тестът падна“ не стига за разследване",
        tags: ["основи"],
        teaser: "В CI конзолата често е единствената следа. Целта е провалът да се обяснява от доказателства, които остават след края на job-а.",
        content: [
          {
            type: "p",
            text: "Редът „тестът падна“ не казва какво е пробвано, с какви данни и какво се е разминало. В CI изходът на job-а често е единственото, което остава. Без контекст разследването излиза по-скъпо от писането на теста.",
          },
          {
            type: "h2",
            text: "Трите изисквания към доказателството",
          },
          {
            type: "list",
            items: [
              "Провалът се обяснява от следите, не от паметта на човека, който е гледал екрана.",
              "Същият прогон дава същите следи.",
              "Следите оцеляват след като job-ът свърши и терминалът се затвори.",
            ],
          },
          {
            type: "callout",
            title: "За QA",
            text: "Тест, който пада с празен лог, се пуска втори път наужким. Тест с вход, адрес и очаквано срещу получено се поправя от първия прочит.",
          },
        ],
      },
      {
        id: "lg-pyramid",
        number: 2,
        title: "Три вида следи",
        subtitle: "Лог, отчет и артефакт",
        tags: ["основи"],
        teaser: "Логът разказва какво е станало. Отчетът брои минали и паднали. Артефактът е файлът, който отваряш след края.",
        content: [
          {
            type: "list",
            items: [
              "Логът е човешкият разказ: какво е направено, къде и с какви входове.",
              "Отчетът е машинното резюме: pass, fail, skip, време и детайл на провала.",
              "Артефактът е файл: снимка, HTML, примерен payload, самият отчет.",
            ],
          },
          {
            type: "example",
            label: "Един и същ провал, три следи",
            prompt: "Лог:\n  START CheckOutBook_Works\n  GET /books/1 -> 200 in 42ms\n  ASSERT expected=true actual=false\n\nОтчет:\n  име, статус, съобщение, време, среда\n\nАртефакт:\n  response.json, request.txt, screenshot.png",
          },
          {
            type: "callout",
            title: "Разделението",
            text: "Логът е хронология със събития и контекст. Отчетът е таблицата с резултати, която CI чете. Артефактът е доказателството, което се отваря на спокойствие.",
          },
        ],
      },
      {
        id: "lg-what",
        number: 3,
        title: "Какво се пише в лога",
        subtitle: "Действие, вход, резултат, разминаване",
        tags: ["логове"],
        teaser: "Всеки ред отговаря на въпрос, който някой ще зададе после. Тайна, цял dump и „нещо се обърка“ не влизат.",
        content: [
          {
            type: "p",
            text: "Логът на теста е историята на изпълнението: ключови действия, входове и изходи, за да се дебъгва без нов прогон. Редът отговаря поне на едно от: какво е опитано, с какви входове или id, какво се е случило, къде се е разминало очакваното с полученото.",
          },
          {
            type: "h2",
            text: "Минимумът",
          },
          {
            type: "list",
            items: [
              "Име на теста, действие и цел: endpoint, URL или страница.",
              "Резултат: статус, булева стойност или ключово поле.",
              "Време, когато то обяснява провала.",
              "Идентификатор, когато го има: bookId, orderId, userId, correlation id при API.",
              "При провал: очаквано срещу получено и съобщението на изключението, плюс една следа за повторение.",
            ],
          },
          {
            type: "h2",
            text: "Какво остава навън",
          },
          {
            type: "list",
            items: [
              "Тайни: токени, пароли, бисквитки.",
              "Огромен dump на всяка стъпка.",
              "Общо съобщение от рода на „нещо се обърка“ или голо „тестът падна“.",
              "Контекст, който съществува само на локалната машина и CI никога няма да види.",
            ],
          },
          {
            type: "example",
            label: "Слаб ред и полезен ред",
            prompt: "Слаб: Error. Something went wrong. Test failed.\n\nПолезен: CheckOutBook(bookId=1) returned false.\nExpected true, got false. corrId=ab12 durationMs=12",
          },
        ],
      },
      {
        id: "lg-levels",
        number: 4,
        title: "Нива и моменти",
        subtitle: "DEBUG, INFO, WARN, ERROR и кога се пише",
        tags: ["логове"],
        teaser: "Нивото казва колко сериозен е редът. Пише се преди важното действие, след него и при провала, с доказателство вместо с цял dump.",
        content: [
          {
            type: "h2",
            text: "Четирите нива",
          },
          {
            type: "list",
            items: [
              "DEBUG е подробна диагностика за разработка.",
              "INFO е ключовата стъпка: старт, край, главно действие.",
              "WARN е неочаквано, при което тестът още може да продължи.",
              "ERROR е грешката, която проваля теста: контекст и изключение.",
            ],
          },
          {
            type: "h2",
            text: "Кога",
          },
          {
            type: "list",
            items: [
              "По желание в началото на теста.",
              "Преди важно действие: API повикване, клик, checkout.",
              "След действието: статус, време, резултат.",
              "При провал се прикача доказателство. Целият свят не се печати в конзолата.",
            ],
          },
          {
            type: "callout",
            title: "Логът е за дебъг",
            text: "Разказ стъпка по стъпка на щастливия път затрупва провала. Остават редовете, които отговарят на въпрос след края.",
          },
        ],
      },
      {
        id: "lg-nunit",
        number: 5,
        title: "Лог в NUnit",
        subtitle: "TestContext, SetUp и TearDown",
        tags: ["NUnit"],
        teaser: "TestContext.Out.WriteLine пише без допълнителна библиотека. Рамката логва старта и края. Тестът логва само своето.",
        content: [
          {
            type: "p",
            text: "Най-малкият вход е вграденият: TestContext.Out.WriteLine. Тестът пише домейн контекста, входовете и ключовите стойности. START, END и FAIL се пишат веднъж в SetUp и TearDown, за да не се копират във всеки метод.",
          },
          {
            type: "example",
            label: "Животът на теста",
            prompt: "[SetUp]\npublic void SetUp()\n{\n    TestContext.Out.WriteLine(\n        $\"START {TestContext.CurrentContext.Test.Name}\");\n}\n\n[TearDown]\npublic void TearDown()\n{\n    var status = TestContext.CurrentContext.Result.Outcome.Status;\n    TestContext.Out.WriteLine(\n        $\"END {TestContext.CurrentContext.Test.Name} status={status}\");\n}",
          },
          {
            type: "example",
            label: "Редът, който е само на този тест",
            prompt: "TestContext.Out.WriteLine(\n    $\"GET /books/{bookId} -> {(int)response.StatusCode} in {elapsed}ms\");",
          },
          {
            type: "callout",
            title: "Разделението на труда",
            text: "SetUp и TearDown пазят общата рамка. Методът пази id, адреса и разминаването. Така нов тест наследява рамката и добавя само своето.",
          },
        ],
      },
      {
        id: "lg-trx",
        number: 6,
        title: "TRX отчет",
        subtitle: "Машинен резултат за CI",
        tags: ["отчети"],
        teaser: "TRX е XML от .NET runner-а. CI го чете: кои тестове са минали, колко са траели и защо е паднал редът.",
        content: [
          {
            type: "p",
            text: "Отчетът е структурирано резюме на прогона: кои тестове са тръгнали, кои са минали, паднали или пропуснати, колко са траели, защо е паднал тестът и често какво е писал в изхода. Логът разказва. Отчетът държи таблото.",
          },
          {
            type: "h2",
            text: "Защо е TRX",
          },
          {
            type: "list",
            items: [
              "TRX е XML форматът на .NET test runner-ите. Направен е за инструменти.",
              "GitHub Actions, Azure DevOps и Jenkins го показват като резултати и тенденция.",
              "Вътре стоят статус, време, съобщение, stack trace и уловеният StdOut.",
            ],
          },
          {
            type: "example",
            label: "Прогон с TRX",
            prompt: "dotnet test --logger \"trx;LogFileName=test-results.trx\" --results-directory TestResults",
          },
          {
            type: "callout",
            title: "Файлът",
            text: "Резултатът е TestResults/test-results.trx. Човек го чете трудно. CI го чете лесно. За човек се прави HTML от същите данни.",
          },
        ],
      },
      {
        id: "lg-html",
        number: 7,
        title: "TRX към HTML",
        subtitle: "Същите данни, отворени в браузър",
        tags: ["отчети"],
        teaser: "trxlog2html взима .trx и прави report.html. Файлът се отваря, праща се и се чете без парсер.",
        content: [
          {
            type: "p",
            text: "HTML се отваря, споделя и преглежда. Данните са същите като в TRX. Сменя се само четимостта.",
          },
          {
            type: "example",
            label: "Инструмент и команда",
            prompt: "dotnet tool install --global trxlog2html\ntrxlog2html -i TestResults/test-results.trx -o TestResults/report.html",
          },
          {
            type: "callout",
            title: "Двата файла заедно",
            text: "TRX остава за CI. HTML остава за човека, който отваря прогона. И двата са артефакти на същия run.",
          },
        ],
      },
      {
        id: "lg-artifacts",
        number: 8,
        title: "Артефакти",
        subtitle: "Файловете, които остават след job-а",
        tags: ["артефакти"],
        teaser: "Артефактът е файл от прогона: отчет, снимка, санитизиран отговор. Тежките файлове се пазят при провал. Папките са предвидими.",
        content: [
          {
            type: "p",
            text: "Артефактът е файл, запазен от прогона, за да се дебъгва след края. Оцелява след терминала и след CI job-а. Пази доказателство, не само pass или fail. Примери: TRX и JUnit XML, HTML отчет, снимка, видео, trace, санитизиран response и request.",
          },
          {
            type: "h2",
            text: "Правила",
          },
          {
            type: "list",
            items: [
              "Артефактите са закачени за конкретен run.",
              "Структурата на папките е една и съща всеки път.",
              "По подразбиране са малки. Тежкото доказателство се пише при провал.",
              "Отчетите също са артефакти.",
            ],
          },
          {
            type: "example",
            label: "Папки",
            prompt: "TestResults/            TRX\nTestResults/report.html\nlogs/                   записани логове, по желание\nevidence/               снимки, отговори, traces",
          },
          {
            type: "callout",
            title: "Проверката",
            text: "Ако друг човек не разбира провала от тези файлове, артефактите не си вършат работата.",
          },
        ],
      },
      {
        id: "lg-allure",
        number: 9,
        title: "Allure",
        subtitle: "Интерактивен отчет върху резултатите",
        tags: ["Allure"],
        teaser: "Интеграцията пише allure-results. CLI прави allure-report: табло, история, стъпки, снимки и филтри.",
        content: [
          {
            type: "p",
            text: "Allure е лек инструмент за отчети. Прави уеб страница с история във времето, снимки и прикачени файлове, категории и етикети, стъпки на теста. Върже се с NUnit, xUnit, MSTest, Jest и Mocha. Сайтът е allurereport.org.",
          },
          {
            type: "h2",
            text: "Какво се вижда",
          },
          {
            type: "list",
            items: [
              "Табло на прогона и графики дали тестовете стоят стабилни.",
              "Снимки и видео.",
              "Категории по feature, story и тежест.",
              "Стъпки, времева линия, филтър и търсене.",
            ],
          },
          {
            type: "h2",
            text: "Двете части",
          },
          {
            type: "list",
            items: [
              "Интеграцията е в тестовия проект и пише папка allure-results.",
              "Allure CLI е на машината и от allure-results прави HTML в allure-report.",
              "Интеграцията не прави красивата страница. Тя пише суровите резултати. CLI ги сглобява.",
            ],
          },
          {
            type: "callout",
            title: "Какво остава от занятието",
            text: "Логът разказва провала с вход и разминаване. TRX е отчетът, който CI брои. HTML го прави четим. Артефактите остават в TestResults, logs и evidence. Allure слага върху същото интерактивна страница.",
          },
        ],
      },
    ],
  }
);
