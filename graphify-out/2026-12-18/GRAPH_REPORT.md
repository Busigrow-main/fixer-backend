# Graph Report - fixer-backend  (2026-12-18)

## Corpus Check
- 353 files · ~211,756 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 6, .example 3, .conf 1)

## Summary
- 3484 nodes · 9584 edges · 154 communities (94 shown, 60 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 491 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `eacd3133`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- appliance.dto.ts
- bookings.service.ts
- technician-platform.module.ts
- ops.module.ts
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- CartService
- Booking
- TechniciansService
- AppliancesController
- BookingsService
- FeedbackService
- technician-schedule.ts
- technician-auth.service.ts
- leads.service.ts
- feedback.service.spec.ts
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- performance-summary.service.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- SettlementsService
- elasticsearch
- TechnicianOnboardingService
- ServicesService
- PartOrdersService
- CreateCheckoutDto
- JobCompletionService
- booking.schema.ts
- GstService
- TechnicianAuthService
- UsersService
- build-shop-api-docx.py
- scripts
- technician-jobs.controller.ts
- @nestjs/common
- elasticsearch
- compilerOptions
- AuthService
- part-order.schema.ts
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- ShopProductType
- SparePartsService
- technician-onboarding.controller.ts
- AppliancesService
- PerformanceSummaryController
- EarningsService
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- CreatePartOrderDto
- part-orders.service.ts
- JobSheetService
- steps
- CreateServiceablePincodeDto
- ShopSettingsService
- scrape-product-images.ts
- WishlistController
- cart.service.ts
- NotificationsController
- ServiceablePincode
- dotenv
- seed-spare-parts-v2.js
- gst.service.ts
- TechnicianAdminService
- .update
- seed-spare-parts.js
- bill-email.service.ts
- paths.ts
- constants.ts
- JobDispatchService
- app.controller.ts
- TechnicianEngineService
- seed.js
- ref_mongodb
- TechnicianDashboardController
- PartOrdersController
- auth.controller.ts
- seed-performance-test-data.ts
- AdminService
- InstallationService
- AddCartItemDto
- VisitsController
- TechnicianSparePartsController
- ShopController
- job-sheet-defaults.ts
- TechnicianOnboardingService
- OnboardingAnalyticsService
- UpdateOrderBillDto
- OffersService
- jest
- notifications.service.ts
- shop-part-help.service.ts
- fix-spare-part-unit-prices.js
- FeedbackService
- eslint.config.mjs
- CreateCheckoutDto
- otp-session.schema.ts
- .bulkUpload
- FeedbackFollowUpQueryDto
- refresh-token.schema.ts
- CreateSparePartDto
- nest-cli.json
- appliances.service.ts
- seed-services.js
- seed-appliances.js
- assertValidCalendarDate
- BookingsController
- seed-admin.js
- seed-shop-appliances.ts
- create-booking.dto.ts
- CustomerServiceHistoryService
- fixxer-autodeploy.sh
- overrides
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- .assignTechnician
- ServiceablePincodeDocument
- quality-checks.sh
- TechniciansService
- seed-settlement-test-data.ts
- fixxer-code.ts
- TechnicianVerificationService
- SubmitFeedbackDto
- wishlist.dto.ts
- cart.schema.ts
- UpdateFeedbackFollowUpDto
- seed-allowed-pincodes.ts

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 155 edges
2. `@nestjs/mongoose` - 136 edges
3. `mongoose` - 135 edges
4. `BookingsService` - 88 edges
5. `CurrentTechnician` - 62 edges
6. `AdminController` - 57 edges
7. `BookingDocument` - 56 edges
8. `Booking` - 54 edges
9. `TechniciansService` - 53 edges
10. `SparePartsService` - 51 edges

## Surprising Connections (you probably didn't know these)
- `presentCompletionBooking()` --calls--> `omitTechnicianForbiddenBookingFields()`  [EXTRACTED]
  src/technician-platform/job-completion/job-completion.service.ts → src/bookings/booking-change-history.ts
- `presentCompletionBooking()` --calls--> `stripFixxerCodeSecrets()`  [EXTRACTED]
  src/technician-platform/job-completion/job-completion.service.ts → src/bookings/fixxer-code.ts
- `computeTechnicianSettlement()` --calls--> `extractInclusiveTax()`  [EXTRACTED]
  src/technician-platform/settlement.ts → src/gst/gst.engine.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `TechnicianPlatformAdminController` --references--> `Roles()`  [EXTRACTED]
  src/technician-platform/admin/technician-platform-admin.controller.ts → src/auth/decorators/roles.decorator.ts

## Import Cycles
- None detected.

## Communities (154 total, 60 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.11
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 2 - "appliance.dto.ts"
Cohesion: 0.21
Nodes (16): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+8 more)

### Community 3 - "bookings.service.ts"
Cohesion: 0.11
Nodes (31): mongodb-memory-server, mongoose, @nestjs/testing, AssignSlotInput, formatSequentialInvoiceNumber(), INVOICE_TEMPLATE_VERSION, invoiceFyCode(), SLOT_END_MINUTES (+23 more)

### Community 4 - "technician-platform.module.ts"
Cohesion: 0.05
Nodes (21): LIVE_JOB_STATUSES, JOB_SHEET_EDITABLE_STATUSES, OnboardingProgressHelper, OnboardingStatusResponse, JOINING_FEE_AMOUNT, ONBOARDING_CALL_COST, ONBOARDING_EVENTS, PAYMENT_GATEWAY (+13 more)

### Community 5 - "ops.module.ts"
Cohesion: 0.05
Nodes (11): UpdateOpsPendingWorkDto, OpsController, OpsQueueScheduler, formatAge(), OpsQueueService, OpsSettingsService, OpsThresholds, DEFAULT_OPS_THRESHOLDS (+3 more)

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.09
Nodes (20): BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES, VERIFIED_GST_BY_CATEGORY, ApplianceType (+12 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.05
Nodes (5): CreateShopPartHelpDto, ShopPartHelpContactDto, QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (56): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0, mongodb-memory-server@^11.2.0 (+48 more)

### Community 9 - "CartService"
Cohesion: 0.24
Nodes (3): cartLineId(), CartService, ShopCartDocument

### Community 10 - "Booking"
Cohesion: 0.05
Nodes (24): OPS_PENDING_REASONS, NEXT_ACTION, OpsOverdueRow, OpsPendingReason, REASON_PRIORITY, OpsSettingsSchema, resolveTechnicianId(), technicianIdQuery() (+16 more)

### Community 11 - "TechniciansService"
Cohesion: 0.08
Nodes (4): liveJobQuery(), TechniciansController, build(), TechniciansService

### Community 13 - "BookingsService"
Cohesion: 0.10
Nodes (5): BookingsService, getServiceNow(), statusRequiresTechnician(), isFixxerStaff(), collectPartsFromVisits()

### Community 15 - "technician-schedule.ts"
Cohesion: 0.08
Nodes (31): assertValidSlot(), cascade(), formatServiceTime(), freeSlots(), holdingWindowsSorted(), holdsSlot(), isMovable(), isWithinWorkingHours() (+23 more)

### Community 16 - "technician-auth.service.ts"
Cohesion: 0.13
Nodes (8): bcrypt, @nestjs/jwt, EmailOtpService, EmailOtpSession, EmailOtpSessionDocument, EmailOtpSessionSchema, AuthTokens, isDuplicateKey()

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "feedback.service.spec.ts"
Cohesion: 0.11
Nodes (14): CustomerAppliance, CustomerApplianceDocument, CustomerApplianceSchema, FeedbackModule, FEEDBACK_ELIGIBLE_STATUSES, FeedbackFollowUp, FeedbackFollowUpDocument, FeedbackFollowUpSchema (+6 more)

### Community 19 - "technician-engine.ts"
Cohesion: 0.09
Nodes (34): activeJobQuery(), assertAssignableTechnician(), assertAssignmentAccepted(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob() (+26 more)

### Community 20 - "TechnicianPartRequestsService"
Cohesion: 0.06
Nodes (10): TechnicianPartRequestsController, CreateTechnicianPartRequestDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, AdminPartRequestsController, TECHNICIAN_PART_REQUEST_STATUSES (+2 more)

### Community 22 - "class-validator"
Cohesion: 0.13
Nodes (5): class-transformer@^0.5.1, class-validator@^0.15.1, class-transformer, class-validator, UpdateOpsSettingsDto

### Community 23 - "@nestjs/swagger"
Cohesion: 0.20
Nodes (10): @nestjs/common, @nestjs/core, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH (+2 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (26): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+18 more)

### Community 25 - "performance-summary.service.ts"
Cohesion: 0.06
Nodes (48): supertest, JOB_PAYOUT_TYPES, PerformanceSummaryController, PerformanceSummaryModule, ACTIVE_BOOKING_STATUSES, DateWindow, PerformanceSummaryGenerationStatus, COMPLETED (+40 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.06
Nodes (35): dependencies, axios@^1.16.1, bcrypt@^6.0.0, cloudinary@^2.10.0, csv-parser@^3.2.0, @elastic/elasticsearch@^9.3.4, google-auth-library@^11.1.0, mongoose@^9.4.1 (+27 more)

### Community 29 - "SettlementsService"
Cohesion: 0.06
Nodes (23): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+15 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "ServicesService"
Cohesion: 0.10
Nodes (4): CreateServiceDto, ServiceSubCategoryDto, ServicesController, ServicesService

### Community 33 - "PartOrdersService"
Cohesion: 0.08
Nodes (15): allocateGrossDiscount(), findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, inclusiveInvoiceBreakdown(), InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType (+7 more)

### Community 35 - "JobCompletionService"
Cohesion: 0.16
Nodes (3): JobCompletionController, JobCompletionService, presentCompletionBooking()

### Community 36 - "booking.schema.ts"
Cohesion: 0.13
Nodes (24): AdditionalCharge, AdditionalChargeSchema, AddressData, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntry, BookingChangeHistoryEntrySchema, GpsLocation (+16 more)

### Community 37 - "GstService"
Cohesion: 0.12
Nodes (4): GstController, GstBreakdownDto, GstExtractDto, GstLineDto

### Community 39 - "UsersService"
Cohesion: 0.17
Nodes (3): TokenService, UserDocument, UsersService

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 42 - "technician-jobs.controller.ts"
Cohesion: 0.26
Nodes (5): PaymentMethodDto, CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 43 - "@nestjs/common"
Cohesion: 0.07
Nodes (31): @nestjs/mongoose, AdminModule, AppliancesModule, AuthModule, BookingSlotShiftScheduler, BookingsModule, BookingSchema, CustomerAppliancesModule (+23 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 47 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.15
Nodes (20): isImageFile(), listImageFiles(), SEED_JSON, buildSkuIndex(), loadSeedProducts(), slugForSku(), AcStockType, AcStockUploadFile (+12 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildTechnicalDescription(), coolingBtu(), DATA_JSON, DescriptionSection, DescriptionSectionType, loadProducts() (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.13
Nodes (19): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), DEFAULT_MIN_GALLERY_BYTES (+11 more)

### Community 53 - "ShopProductType"
Cohesion: 0.15
Nodes (8): InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 54 - "SparePartsService"
Cohesion: 0.05
Nodes (10): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX, SearchService, CategoryTreeDocument, ModelDocument, SparePartsController (+2 more)

### Community 55 - "technician-onboarding.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.06
Nodes (11): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryQueryDto, PerformanceSummaryScheduler, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate(), PerformanceSummaryService (+3 more)

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.18
Nodes (12): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+4 more)

### Community 62 - "CreatePartOrderDto"
Cohesion: 0.13
Nodes (6): plainText(), sanitizeContact(), ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto

### Community 63 - "part-orders.service.ts"
Cohesion: 0.10
Nodes (25): Appliance, ApplianceDocument, ApplianceSchema, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec (+17 more)

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 67 - "ShopSettingsService"
Cohesion: 0.16
Nodes (5): SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopSettingsService

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.18
Nodes (21): downloadImage(), extFromUrl(), IMAGE_EXT, normalizeImageUrl(), sleep(), filterAndRankImageUrls(), imageContentKey(), isProductImageUrl() (+13 more)

### Community 70 - "cart.service.ts"
Cohesion: 0.23
Nodes (14): InstallationOption, applianceToShopCard(), applyDiscount(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES, money() (+6 more)

### Community 73 - "dotenv"
Cohesion: 0.13
Nodes (9): dotenv@^17.4.2, serviceablePincodes, dotenv, main(), MappingEntry, parseArgs(), PlanRow, validateEntry() (+1 more)

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "gst.service.ts"
Cohesion: 0.16
Nodes (20): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), GstModule, GstService (+12 more)

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "bill-email.service.ts"
Cohesion: 0.05
Nodes (38): RFC-2047, @azure/communication-email@^1.1.0, @azure/communication-email, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, EmailService (+30 more)

### Community 80 - "paths.ts"
Cohesion: 0.13
Nodes (29): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, STOCK_UPLOAD_JSON (+21 more)

### Community 81 - "constants.ts"
Cohesion: 0.15
Nodes (22): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+14 more)

### Community 82 - "JobDispatchService"
Cohesion: 0.17
Nodes (3): DispatchEscalationScheduler, JobDispatchService, build()

### Community 84 - "TechnicianEngineService"
Cohesion: 0.08
Nodes (11): omitTechnicianForbiddenBookingFields(), TechnicianEngineService, categoriesForServiceSlug(), SERVICE_SLUG_TO_CATEGORIES, technicianOffersCategories(), buildJobsService(), buildProfile(), buildService() (+3 more)

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 89 - "auth.controller.ts"
Cohesion: 0.28
Nodes (8): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto, QuickLoginRateLimitGuard

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 93 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.33
Nodes (8): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), VISIT_CATEGORY

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "OffersService"
Cohesion: 0.06
Nodes (12): AdminOffersController, OffersController, OfferInput, OffersService, Offer, OFFER_AUDIENCES, OFFER_THEMES, OfferAudience (+4 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 104 - "notifications.service.ts"
Cohesion: 0.28
Nodes (3): Notification, NotificationDocument, NotificationSchema

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 109 - "CreateCheckoutDto"
Cohesion: 0.29
Nodes (3): CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 110 - "otp-session.schema.ts"
Cohesion: 0.17
Nodes (4): OtpService, OtpSession, OtpSessionDocument, OtpSessionSchema

### Community 113 - "refresh-token.schema.ts"
Cohesion: 0.25
Nodes (3): RefreshToken, RefreshTokenDocument, RefreshTokenSchema

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 116 - "appliances.service.ts"
Cohesion: 0.31
Nodes (6): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), ApplianceResponseDto

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 122 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 123 - "seed-shop-appliances.ts"
Cohesion: 0.33
Nodes (6): images, SeedItem, seedItems, seedShopAppliances(), ShopCategory, toApplianceDocument()

### Community 124 - "create-booking.dto.ts"
Cohesion: 0.47
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 127 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 135 - ".assignTechnician"
Cohesion: 0.14
Nodes (13): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditContext, BookingAuditField, BookingChangeEventInput, buildChangeEvent(), normalizeAuditValue(), TECHNICIAN_OMIT_BOOKING_FIELDS (+5 more)

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.31
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 144 - "fixxer-code.ts"
Cohesion: 0.14
Nodes (15): AppModule, JwtStrategy, sealCode(), assertFixxerCodeConfigured(), decryptFixxerCode(), encryptionKey(), FixxerCodeFields, fixxerCodeKey() (+7 more)

### Community 160 - "wishlist.dto.ts"
Cohesion: 0.27
Nodes (4): AddWishlistItemDto, SoftWishlistSnapshotDto, WishlistItemIdParams, WishlistItemRefDto

### Community 161 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

## Knowledge Gaps
- **34 isolated node(s):** `FIXXER_LOCKED`, `CONTACTED`, `CONVERTED`, `IN_PROGRESS`, `NEW` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1029 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **60 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/swagger` to `bookings.service.ts`, `technician-platform.module.ts`, `ops.module.ts`, `spare-parts.service.ts`, `package.json`, `Booking`, `technician-auth.service.ts`, `fixxer-code.ts`, `feedback.service.spec.ts`, `leads.service.ts`, `technician-engine.ts`, `admin.controller.ts`, `performance-summary.service.ts`, `dependencies`, `SettlementsService`, `technician-jobs.controller.ts`, `@nestjs/common`, `SparePartsService`, `technician-onboarding.controller.ts`, `PerformanceSummaryController`, `part-orders.service.ts`, `ShopSettingsService`, `cart.service.ts`, `gst.service.ts`, `bill-email.service.ts`, `JobDispatchService`, `app.controller.ts`, `TechnicianEngineService`, `auth.controller.ts`, `AdminService`, `OffersService`, `notifications.service.ts`, `appliances.service.ts`, `assertValidCalendarDate`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **What connects `FIXXER_LOCKED`, `CONTACTED`, `CONVERTED` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.11379800853485064 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `bookings.service.ts` to `technician-platform.module.ts`, `ops.module.ts`, `spare-parts.service.ts`, `.assignTechnician`, `package.json`, `Booking`, `TechniciansService`, `technician-auth.service.ts`, `leads.service.ts`, `feedback.service.spec.ts`, `performance-summary.service.ts`, `dependencies`, `cart.schema.ts`, `booking.schema.ts`, `seed-allowed-pincodes.ts`, `@nestjs/common`, `part-order.schema.ts`, `seed-appliances.ts`, `ShopProductType`, `seed-5000-parts.js`, `part-orders.service.ts`, `ShopSettingsService`, `cart.service.ts`, `dotenv`, `seed-spare-parts-v2.js`, `seed-spare-parts.js`, `bill-email.service.ts`, `constants.ts`, `JobDispatchService`, `TechnicianEngineService`, `seed.js`, `OffersService`, `notifications.service.ts`, `fix-spare-part-unit-prices.js`, `otp-session.schema.ts`, `refresh-token.schema.ts`, `appliances.service.ts`, `seed-services.js`, `seed-appliances.js`, `seed-admin.js`, `seed-shop-appliances.ts`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11382113821138211 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/common` to `bookings.service.ts`, `technician-platform.module.ts`, `ops.module.ts`, `spare-parts.service.ts`, `package.json`, `Booking`, `technician-auth.service.ts`, `leads.service.ts`, `feedback.service.spec.ts`, `performance-summary.service.ts`, `dependencies`, `cart.schema.ts`, `booking.schema.ts`, `part-order.schema.ts`, `ShopProductType`, `part-orders.service.ts`, `ShopSettingsService`, `cart.service.ts`, `bill-email.service.ts`, `OffersService`, `notifications.service.ts`, `otp-session.schema.ts`, `refresh-token.schema.ts`, `appliances.service.ts`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `technician-platform.module.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.054426705370101594 - nodes in this community are weakly interconnected._