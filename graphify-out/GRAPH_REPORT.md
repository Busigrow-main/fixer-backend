# Graph Report - fixer-backend  (2026-12-18)

## Corpus Check
- 367 files · ~216,834 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 6, .example 3, .conf 1)

## Summary
- 3602 nodes · 9883 edges · 184 communities (106 shown, 78 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 501 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cb89343b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- bookings.service.ts
- TechniciansService
- OpsQueueService
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- AppliancesController
- Booking
- TechniciansService
- appliance.dto.ts
- BookingsService
- FeedbackService
- technician-schedule.ts
- @nestjs/common
- CreateLeadDto
- SettlementsController
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- performance-summary.service.spec.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- RecordSettlementPaymentDto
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
- technician-platform.module.ts
- elasticsearch
- compilerOptions
- AuthService
- checkout.service.ts
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- checkout.service.ts
- SparePartsService
- technician-jobs.controller.ts
- cart.schema.ts
- PerformanceSummaryController
- CasePromiseController
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- CreatePartOrderDto
- part-orders.service.ts
- JobSheetService
- steps
- EarningsService
- shop.module.ts
- scrape-product-images.ts
- WishlistController
- ErpController
- NotificationsController
- ServiceablePincode
- dotenv
- seed-spare-parts-v2.js
- gst.service.ts
- SettlementsService
- .update
- seed-spare-parts.js
- bill-email.service.ts
- paths.ts
- settlement.ts
- shop-part-help.service.spec.ts
- app.controller.ts
- TechnicianEngineService
- seed.js
- ref_mongodb
- TechnicianDashboardController
- CartService
- auth.controller.ts
- seed-performance-test-data.ts
- SparePartsService
- leads.service.ts
- AddCartItemDto
- VisitsController
- TechnicianSparePartsController
- case-promise.dto.ts
- job-sheet-defaults.ts
- @nestjs/schedule
- settlement.ts
- UpdateOrderBillDto
- OffersService
- jest
- Warranty
- AppliancesService
- GstController
- fix-spare-part-unit-prices.js
- Booking
- eslint.config.mjs
- TechnicianAuthService
- part-order.schema.ts
- notifications.service.ts
- EmailOtpService
- nest-cli.json
- seed-services.js
- seed-appliances.js
- BookingsController
- seed-admin.js
- InstallationController
- fixxer-autodeploy.sh
- fixxer-code.ts
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- case-promise.service.ts
- quality-checks.sh
- CustomerServiceHistoryService
- seed-settlement-test-data.ts
- main.ts
- TechnicianVerificationService
- SettlementStatus
- categoriesForServiceSlug
- wishlist.dto.ts
- .update
- ref_path
- bookings.controller.ts
- seed-allowed-pincodes.ts
- appliance-types.ts
- .bulkUpload
- CreateServiceablePincodeDto
- LeadStatus
- OnboardingProgressHelper
- .checkSlot
- Prop
- SettlementPaymentStatus
- assertValidCalendarDate
- technician-onboarding.controller.ts
- overrides
- BranchScopeGuard
- QuickLoginRateLimitGuard
- PerformanceSummaryGenerationStatus
- SettlementAdjustment
- SettlementsModule

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 163 edges
2. `mongoose` - 142 edges
3. `@nestjs/mongoose` - 141 edges
4. `BookingsService` - 89 edges
5. `CurrentTechnician` - 62 edges
6. `BookingDocument` - 60 edges
7. `Booking` - 58 edges
8. `AdminController` - 57 edges
9. `Roles()` - 55 edges
10. `TechniciansService` - 53 edges

## Surprising Connections (you probably didn't know these)
- `sealCode()` --calls--> `issueFixxerCode()`  [EXTRACTED]
  src/bookings/bookings.state-machine.spec.ts → src/bookings/fixxer-code.ts
- `ErpController` --references--> `Roles()`  [EXTRACTED]
  src/erp/erp.controller.ts → src/auth/decorators/roles.decorator.ts
- `adapt()` --calls--> `buildTechnicianPayoutLines()`  [EXTRACTED]
  src/scripts/recalc-technician-earnings.ts → src/technician-platform/settlement.ts
- `adapt()` --calls--> `computeTechnicianSettlement()`  [EXTRACTED]
  src/scripts/recalc-technician-earnings.ts → src/technician-platform/settlement.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts

## Import Cycles
- None detected.

## Communities (184 total, 78 thin omitted)

### Community 3 - "bookings.service.ts"
Cohesion: 0.10
Nodes (26): mongodb-memory-server, @nestjs/testing, AssignSlotInput, formatSequentialInvoiceNumber(), INVOICE_TEMPLATE_VERSION, invoiceFyCode(), SLOT_END_MINUTES, BookingDocument (+18 more)

### Community 4 - "TechniciansService"
Cohesion: 0.06
Nodes (17): LIVE_JOB_STATUSES, liveJobQuery(), OnboardingAnalyticsService, OnboardingStatusResponse, AllowedPincode, AllowedPincodeDocument, AllowedPincodeSchema, PaymentOrder (+9 more)

### Community 5 - "OpsQueueService"
Cohesion: 0.05
Nodes (11): UpdateOpsPendingWorkDto, OpsController, OpsQueueScheduler, formatAge(), OpsQueueService, OpsSettingsService, OpsThresholds, DEFAULT_OPS_THRESHOLDS (+3 more)

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.10
Nodes (20): BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES, VERIFIED_GST_BY_CATEGORY, ApplianceType (+12 more)

### Community 7 - "ShopPartHelpController"
Cohesion: 0.06
Nodes (5): CreateShopPartHelpDto, ShopPartHelpContactDto, QuoteShopPartHelpDto, ShopPartHelpController, ShopPartHelpService

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (56): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0, mongodb-memory-server@^11.2.0 (+48 more)

### Community 10 - "Booking"
Cohesion: 0.07
Nodes (24): buildChangeEvent(), resolveTechnicianId(), JobSheetSaveBody, PART_INVENTORY_TRANSACTION_TYPES, PartInventoryTransaction, PartInventoryTransactionDocument, PartInventoryTransactionSchema, PartInventoryTransactionType (+16 more)

### Community 12 - "appliance.dto.ts"
Cohesion: 0.21
Nodes (16): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+8 more)

### Community 13 - "BookingsService"
Cohesion: 0.08
Nodes (10): BookingAuditContext, BookingsService, getServiceNow(), isTechOccupyingStatus(), describeSlotClash(), formatServiceTime(), isFixxerStaff(), SlotCheck (+2 more)

### Community 14 - "FeedbackService"
Cohesion: 0.06
Nodes (4): FeedbackFollowUpQueryDto, SubmitFeedbackDto, FeedbackController, FeedbackService

### Community 15 - "technician-schedule.ts"
Cohesion: 0.11
Nodes (30): assertNotInPast(), assertValidSlot(), cascade(), freeSlots(), holdingWindowsSorted(), holdsSlot(), isMovable(), isWithinWorkingHours() (+22 more)

### Community 16 - "@nestjs/common"
Cohesion: 0.08
Nodes (18): bcrypt, mongoose, @nestjs/common, @nestjs/jwt, @nestjs/mongoose, EmailOtpSession, EmailOtpSessionDocument, EmailOtpSessionSchema (+10 more)

### Community 17 - "CreateLeadDto"
Cohesion: 0.09
Nodes (5): CreateLeadDto, LeadsController, LeadType, BUSINESS, TECHNICIAN

### Community 19 - "technician-engine.ts"
Cohesion: 0.11
Nodes (34): activeJobQuery(), assertAssignableTechnician(), assertAssignmentAccepted(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob() (+26 more)

### Community 20 - "TechnicianPartRequestsService"
Cohesion: 0.06
Nodes (9): TechnicianPartRequestsController, CreateTechnicianPartRequestDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, AdminPartRequestsController, TECHNICIAN_PART_REQUEST_STATUSES (+1 more)

### Community 22 - "class-validator"
Cohesion: 0.06
Nodes (8): class-transformer, class-validator, UpdateFeedbackFollowUpDto, FEEDBACK_FOLLOW_UP_STATUSES, UpdateOpsSettingsDto, ShopPartHelpQueryDto, SHOP_PART_HELP_STATUSES, RejectApplicationDto

### Community 23 - "@nestjs/swagger"
Cohesion: 0.26
Nodes (7): @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH, CreateOfferDto

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (27): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+19 more)

### Community 25 - "performance-summary.service.spec.ts"
Cohesion: 0.13
Nodes (24): supertest, ServicePerformanceBreakdownSchema, ServicePerformanceMetricBreakdownSchema, ServicePerformanceSummary, ServicePerformanceSummaryDocument, ServicePerformanceSummarySchema, TechnicianPerformanceBreakdownSchema, Earning (+16 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, axios@^1.16.1, @azure/communication-email@^1.1.0, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0 (+31 more)

### Community 29 - "RecordSettlementPaymentDto"
Cohesion: 0.15
Nodes (10): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto (+2 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "ServicesService"
Cohesion: 0.10
Nodes (4): CreateServiceDto, ServiceSubCategoryDto, ServicesController, ServicesService

### Community 33 - "PartOrdersService"
Cohesion: 0.08
Nodes (15): allocateGrossDiscount(), findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, inclusiveInvoiceBreakdown(), InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType (+7 more)

### Community 34 - "CreateCheckoutDto"
Cohesion: 0.08
Nodes (5): CheckoutController, CheckoutService, CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 36 - "booking.schema.ts"
Cohesion: 0.09
Nodes (30): AdditionalCharge, AdditionalChargeSchema, AddressData, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntry, BookingChangeHistoryEntrySchema, GpsLocation (+22 more)

### Community 37 - "GstService"
Cohesion: 0.26
Nodes (3): GstBreakdownDto, GstExtractDto, GstLineDto

### Community 39 - "UsersService"
Cohesion: 0.12
Nodes (4): JwtStrategy, jwtSecret(), isDuplicateKey(), UsersService

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 43 - "technician-platform.module.ts"
Cohesion: 0.05
Nodes (25): AdminModule, AppModule, BookingSlotShiftScheduler, BookingsModule, CustomerAppliancesModule, FeedbackModule, GstModule, ServiceablePincodeDocument (+17 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 47 - "checkout.service.ts"
Cohesion: 0.20
Nodes (15): cartLineId(), InstallationOption, applianceToShopCard(), applyDiscount(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES (+7 more)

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
Cohesion: 0.12
Nodes (21): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+13 more)

### Community 53 - "checkout.service.ts"
Cohesion: 0.16
Nodes (8): InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 54 - "SparePartsService"
Cohesion: 0.06
Nodes (8): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX, SearchService, CreateSparePartDto, SparePartsQueryDto, SparePartsController

### Community 55 - "technician-jobs.controller.ts"
Cohesion: 0.26
Nodes (4): CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 56 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.08
Nodes (10): PerformanceSummaryController, PerformanceSummaryQueryDto, ACTIVE_BOOKING_STATUSES, businessDateFromInstant(), DateWindow, isDuplicateKeyError(), parseBusinessDate(), PerformanceSummaryService (+2 more)

### Community 58 - "CasePromiseController"
Cohesion: 0.11
Nodes (3): BranchScopedRequest, CasePromiseController, CasePromiseService

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.18
Nodes (13): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+5 more)

### Community 62 - "CreatePartOrderDto"
Cohesion: 0.08
Nodes (7): plainText(), sanitizeContact(), ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto, PartOrdersController

### Community 63 - "part-orders.service.ts"
Cohesion: 0.11
Nodes (21): Appliance, ApplianceDocument, ApplianceSchema, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec (+13 more)

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 67 - "shop.module.ts"
Cohesion: 0.11
Nodes (9): AppliancesModule, SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopController, ShopMaintenanceGuard, ShopService (+1 more)

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.18
Nodes (21): downloadImage(), extFromUrl(), IMAGE_EXT, normalizeImageUrl(), sleep(), filterAndRankImageUrls(), imageContentKey(), isProductImageUrl() (+13 more)

### Community 70 - "ErpController"
Cohesion: 0.16
Nodes (3): branchFilter(), ErpController, ErpService

### Community 73 - "dotenv"
Cohesion: 0.12
Nodes (9): dotenv@^17.4.2, serviceablePincodes, dotenv, main(), MappingEntry, parseArgs(), PlanRow, validateEntry() (+1 more)

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "gst.service.ts"
Cohesion: 0.21
Nodes (18): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC, FIXXER_SERVICE_GST_PERCENT (+10 more)

### Community 76 - "SettlementsService"
Cohesion: 0.18
Nodes (6): businessDate(), isDuplicateKeyError(), parseBusinessDate(), previousBusinessDate(), SettlementsService, windowForBusinessDate()

### Community 77 - ".update"
Cohesion: 0.12
Nodes (3): buildProfile(), TechnicianProfileController, TechnicianProfileService

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "bill-email.service.ts"
Cohesion: 0.05
Nodes (36): RFC-2047, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, EmailService, encodeAddress(), encodeHeader() (+28 more)

### Community 80 - "paths.ts"
Cohesion: 0.14
Nodes (27): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, STOCK_UPLOAD_JSON (+19 more)

### Community 81 - "settlement.ts"
Cohesion: 0.28
Nodes (12): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+4 more)

### Community 82 - "shop-part-help.service.spec.ts"
Cohesion: 0.15
Nodes (7): PartOrdersModule, ShopPartHelpRequest, ShopPartHelpRequestDocument, ShopPartHelpRequestSchema, ShopPartHelpModule, SparePartsModule, USER_PUBLIC_POPULATE

### Community 84 - "TechnicianEngineService"
Cohesion: 0.10
Nodes (6): TechnicianEngineService, toHttp(), buildJobsService(), buildService(), presentTechnicianBooking(), TechnicianJobsService

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 89 - "auth.controller.ts"
Cohesion: 0.47
Nodes (7): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 91 - "SparePartsService"
Cohesion: 0.12
Nodes (6): AdminService, makeService(), CategoryTreeDocument, ModelDocument, literalSearchRegex(), SparePartsService

### Community 92 - "leads.service.ts"
Cohesion: 0.20
Nodes (5): LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema

### Community 93 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 96 - "case-promise.dto.ts"
Cohesion: 0.42
Nodes (5): CasePromiseQueryDto, CreateCasePromiseDto, UpdateCasePromiseDto, CasePromiseStatus, CasePromiseType

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.27
Nodes (9): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), partsFromVisits() (+1 more)

### Community 98 - "@nestjs/schedule"
Cohesion: 0.19
Nodes (4): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryScheduler, SettlementScheduler

### Community 99 - "settlement.ts"
Cohesion: 0.16
Nodes (15): INVENTORY_PART_COMMISSION_RATE, JOINING_FEE_AMOUNT, ONBOARDING_CALL_COST, ONBOARDING_EVENTS, PAYMENT_GATEWAY, SELF_PART_PLATFORM_FEE, buildTechnicianPayoutLines(), computeTechnicianSettlement() (+7 more)

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "OffersService"
Cohesion: 0.06
Nodes (13): AdminOffersController, OffersController, OffersModule, OfferInput, OffersService, Offer, OFFER_AUDIENCES, OFFER_THEMES (+5 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 107 - "Booking"
Cohesion: 0.10
Nodes (21): AuthModule, Booking, BookingSchema, MapApplianceInput, CustomerAppliance, CustomerApplianceDocument, CustomerApplianceSchema, FEEDBACK_ELIGIBLE_STATUSES (+13 more)

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 110 - "TechnicianAuthService"
Cohesion: 0.12
Nodes (3): TechnicianAuthService, OtpService, TokenService

### Community 112 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 113 - "notifications.service.ts"
Cohesion: 0.22
Nodes (3): Notification, NotificationDocument, NotificationSchema

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 122 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 127 - "fixxer-code.ts"
Cohesion: 0.13
Nodes (18): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, BookingChangeEventInput, normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS, sealCode() (+10 more)

### Community 135 - "case-promise.service.ts"
Cohesion: 0.13
Nodes (8): BRANCH_SCOPE_KEY, CasePromiseModule, CASE_PROMISE_STATUSES, CASE_PROMISE_TYPES, CasePromise, CasePromiseDocument, CasePromiseSchema, ErpModule

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 144 - "main.ts"
Cohesion: 0.50
Nodes (3): @nestjs/core, setupSwagger(), bootstrap()

### Community 158 - "SettlementStatus"
Cohesion: 0.20
Nodes (10): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+2 more)

### Community 159 - "categoriesForServiceSlug"
Cohesion: 0.31
Nodes (3): categoriesForServiceSlug(), SERVICE_SLUG_TO_CATEGORIES, technicianOffersCategories()

### Community 160 - "wishlist.dto.ts"
Cohesion: 0.17
Nodes (5): AddWishlistItemDto, SoftWishlistSnapshotDto, SyncWishlistDto, WishlistItemIdParams, WishlistItemRefDto

### Community 162 - "ref_path"
Cohesion: 0.29
Nodes (6): images, SeedItem, seedItems, seedShopAppliances(), ShopCategory, toApplianceDocument()

### Community 163 - "bookings.controller.ts"
Cohesion: 0.43
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 167 - "appliance-types.ts"
Cohesion: 0.40
Nodes (5): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory()

### Community 170 - "LeadStatus"
Cohesion: 0.33
Nodes (6): LeadStatus, CONTACTED, CONVERTED, IN_PROGRESS, NEW, REJECTED

### Community 173 - "Prop"
Cohesion: 0.60
Nodes (3): ServicePerformanceBreakdown, ServicePerformanceMetricBreakdown, TechnicianPerformanceBreakdown

### Community 174 - "SettlementPaymentStatus"
Cohesion: 0.40
Nodes (5): SettlementPaymentStatus, FAILED, NOT_INITIATED, PENDING, SUCCESS

### Community 176 - "technician-onboarding.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

### Community 177 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 180 - "PerformanceSummaryGenerationStatus"
Cohesion: 0.50
Nodes (4): PerformanceSummaryGenerationStatus, COMPLETED, FAILED, PREPARING

## Knowledge Gaps
- **34 isolated node(s):** `FIXXER_LOCKED`, `CONTACTED`, `CONVERTED`, `IN_PROGRESS`, `NEW` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1083 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **78 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/common` to `bookings.service.ts`, `TechniciansService`, `OpsQueueService`, `spare-parts.service.ts`, `case-promise.service.ts`, `package.json`, `Booking`, `appliance.dto.ts`, `technician-schedule.ts`, `technician-engine.ts`, `@nestjs/swagger`, `admin.controller.ts`, `performance-summary.service.spec.ts`, `dependencies`, `wishlist.dto.ts`, `bookings.controller.ts`, `booking.schema.ts`, `GstService`, `UsersService`, `technician-platform.module.ts`, `assertValidCalendarDate`, `checkout.service.ts`, `technician-onboarding.controller.ts`, `checkout.service.ts`, `SparePartsService`, `technician-jobs.controller.ts`, `PerformanceSummaryController`, `part-orders.service.ts`, `shop.module.ts`, `gst.service.ts`, `bill-email.service.ts`, `shop-part-help.service.spec.ts`, `app.controller.ts`, `auth.controller.ts`, `SparePartsService`, `leads.service.ts`, `@nestjs/schedule`, `OffersService`, `Booking`, `notifications.service.ts`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **What connects `FIXXER_LOCKED`, `CONTACTED`, `CONVERTED` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.13548387096774195 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `@nestjs/common` to `bookings.service.ts`, `TechniciansService`, `OpsQueueService`, `spare-parts.service.ts`, `case-promise.service.ts`, `package.json`, `Booking`, `appliance.dto.ts`, `technician-schedule.ts`, `performance-summary.service.spec.ts`, `dependencies`, `ref_path`, `booking.schema.ts`, `seed-allowed-pincodes.ts`, `technician-platform.module.ts`, `checkout.service.ts`, `seed-appliances.ts`, `checkout.service.ts`, `cart.schema.ts`, `PerformanceSummaryController`, `seed-5000-parts.js`, `part-orders.service.ts`, `shop.module.ts`, `dotenv`, `seed-spare-parts-v2.js`, `seed-spare-parts.js`, `bill-email.service.ts`, `settlement.ts`, `shop-part-help.service.spec.ts`, `seed.js`, `leads.service.ts`, `OffersService`, `fix-spare-part-unit-prices.js`, `Booking`, `part-order.schema.ts`, `notifications.service.ts`, `seed-services.js`, `seed-appliances.js`, `seed-admin.js`, `fixxer-code.ts`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09557109557109557 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `@nestjs/swagger` to `AdminController`, `OpsQueueService`, `ShopPartHelpController`, `AppliancesController`, `TechniciansService`, `FeedbackService`, `CreateLeadDto`, `SettlementsController`, `TechnicianPartRequestsService`, `TechnicianPlatformAdminController`, `admin.controller.ts`, `CustomerAppliancesService`, `ServicesService`, `SparePartsService`, `PerformanceSummaryController`, `CasePromiseController`, `ErpController`, `bill-email.service.ts`, `VisitsController`, `OffersService`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `TechniciansService` be split into smaller, more focused modules?**
  _Cohesion score 0.05844155844155844 - nodes in this community are weakly interconnected._